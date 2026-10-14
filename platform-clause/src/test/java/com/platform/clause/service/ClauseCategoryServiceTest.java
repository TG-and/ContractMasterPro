package com.platform.clause.service;

import com.platform.clause.dto.ClauseCategoryRequest;
import com.platform.clause.entity.ClauseCategory;
import com.platform.clause.repository.ClauseCategoryRepository;
import com.platform.clause.repository.ClauseRepository;
import com.platform.common.exception.BusinessException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * {@link ClauseCategoryService} 单测：列表、必填校验、父分类校验、引用校验、逻辑删除。
 */
class ClauseCategoryServiceTest {

    private ClauseCategoryRepository categoryRepository;
    private ClauseRepository clauseRepository;
    private ClauseCategoryService service;

    @BeforeEach
    void setUp() {
        categoryRepository = mock(ClauseCategoryRepository.class);
        clauseRepository = mock(ClauseRepository.class);
        service = new ClauseCategoryService(categoryRepository, clauseRepository);
    }

    @Test
    void listReturnsRepositoryResult() {
        ClauseCategory first = category(1L, "合规");
        ClauseCategory second = category(2L, "商务");
        when(categoryRepository.findByDeletedFalseOrderBySortOrderAscIdAsc()).thenReturn(List.of(first, second));

        assertThat(service.list()).containsExactly(first, second);
    }

    @Test
    void getThrowsWhenCategoryNotFound() {
        when(categoryRepository.findByIdAndDeletedFalse(404L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> service.get(404L))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("分类不存在");
    }

    @Test
    void createRejectsMissingName() {
        ClauseCategoryRequest request = new ClauseCategoryRequest();
        request.setName("  ");
        assertThatThrownBy(() -> service.create(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("分类名称不能为空");
        verify(categoryRepository, never()).save(any(ClauseCategory.class));
    }

    @Test
    void createRejectsUnknownParent() {
        ClauseCategoryRequest request = new ClauseCategoryRequest();
        request.setName("子分类");
        request.setParentId(99L);
        when(categoryRepository.findByIdAndDeletedFalse(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.create(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("父分类不存在");
    }

    @Test
    void createTrimsNameAndAppliesDefaults() {
        ClauseCategoryRequest request = new ClauseCategoryRequest();
        request.setName("  新分类  ");
        request.setParentId(null);
        when(categoryRepository.save(any(ClauseCategory.class))).thenAnswer(invocation -> invocation.getArgument(0));

        ClauseCategory created = service.create(request);

        assertThat(created.getName()).isEqualTo("新分类");
        assertThat(created.getParentId()).isZero();
        assertThat(created.getSortOrder()).isZero();
        assertThat(created.getEnabled()).isTrue();
    }

    @Test
    void updateRejectsSelfAsParent() {
        ClauseCategory existing = category(3L, "分类");
        when(categoryRepository.findByIdAndDeletedFalse(3L)).thenReturn(Optional.of(existing));

        ClauseCategoryRequest request = new ClauseCategoryRequest();
        request.setName("分类");
        request.setParentId(3L);

        assertThatThrownBy(() -> service.update(3L, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("父分类不能是自身");
    }

    @Test
    void deleteRejectedWhenHasChildCategories() {
        when(categoryRepository.findByIdAndDeletedFalse(1L)).thenReturn(Optional.of(category(1L, "父")));
        when(categoryRepository.existsByParentIdAndDeletedFalse(1L)).thenReturn(true);

        assertThatThrownBy(() -> service.delete(1L))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("子分类");
        verify(categoryRepository, never()).save(any(ClauseCategory.class));
    }

    @Test
    void deleteRejectedWhenReferencedByClauses() {
        when(categoryRepository.findByIdAndDeletedFalse(1L)).thenReturn(Optional.of(category(1L, "父")));
        when(categoryRepository.existsByParentIdAndDeletedFalse(1L)).thenReturn(false);
        when(clauseRepository.countByCategoryIdAndDeletedFalse(1L)).thenReturn(2L);

        assertThatThrownBy(() -> service.delete(1L))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("已被条款引用");
        verify(categoryRepository, never()).save(any(ClauseCategory.class));
    }

    @Test
    void deleteSucceedsAndPerformsLogicalDelete() {
        ClauseCategory existing = category(1L, "孤立分类");
        when(categoryRepository.findByIdAndDeletedFalse(1L)).thenReturn(Optional.of(existing));
        when(categoryRepository.existsByParentIdAndDeletedFalse(1L)).thenReturn(false);
        when(clauseRepository.countByCategoryIdAndDeletedFalse(1L)).thenReturn(0L);
        when(categoryRepository.save(any(ClauseCategory.class))).thenAnswer(invocation -> invocation.getArgument(0));

        service.delete(1L);

        assertThat(existing.getDeleted()).isTrue();
        verify(categoryRepository).save(existing);
        verify(categoryRepository, never()).delete(any(ClauseCategory.class));
    }

    @Test
    void updateRejectedWhenParentIsOwnChildFormingCycle() {
        // A(1) 是 B(2) 的父；把 A 的父改成 B → 形成环 A→B→A
        ClauseCategory self = category(1L, "A");
        ClauseCategory child = categoryWithParent(2L, "B", 1L);
        when(categoryRepository.findByIdAndDeletedFalse(1L)).thenReturn(Optional.of(self));
        when(categoryRepository.findByIdAndDeletedFalse(2L)).thenReturn(Optional.of(child));

        ClauseCategoryRequest request = new ClauseCategoryRequest();
        request.setName("A");
        request.setParentId(2L);

        assertThatThrownBy(() -> service.update(1L, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("循环");
        verify(categoryRepository, never()).save(any(ClauseCategory.class));
    }

    @Test
    void updateRejectedWhenParentIsDeeperDescendantFormingCycle() {
        // 链 A(1) ← B(2) ← C(3)（箭头表示"父是"）；把 A 的父设为 C（隔代下级）→ 成环
        ClauseCategory self = category(1L, "A");
        ClauseCategory grandchild = categoryWithParent(3L, "C", 2L);
        ClauseCategory middle = categoryWithParent(2L, "B", 1L);
        when(categoryRepository.findByIdAndDeletedFalse(1L)).thenReturn(Optional.of(self));
        when(categoryRepository.findByIdAndDeletedFalse(3L)).thenReturn(Optional.of(grandchild));
        when(categoryRepository.findByIdAndDeletedFalse(2L)).thenReturn(Optional.of(middle));

        ClauseCategoryRequest request = new ClauseCategoryRequest();
        request.setName("A");
        request.setParentId(3L);

        assertThatThrownBy(() -> service.update(1L, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("循环");
        verify(categoryRepository, never()).save(any(ClauseCategory.class));
    }

    @Test
    void updateAllowsReparentingToNonDescendant() {
        // 合法重挂：A(1) 挂到无关根分类 R(3) 下应当允许
        ClauseCategory self = category(1L, "A");
        ClauseCategory root = categoryWithParent(3L, "R", 0L);
        when(categoryRepository.findByIdAndDeletedFalse(1L)).thenReturn(Optional.of(self));
        when(categoryRepository.findByIdAndDeletedFalse(3L)).thenReturn(Optional.of(root));
        when(categoryRepository.save(any(ClauseCategory.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        ClauseCategoryRequest request = new ClauseCategoryRequest();
        request.setName("A");
        request.setParentId(3L);

        ClauseCategory updated = service.update(1L, request);

        assertThat(updated.getParentId()).isEqualTo(3L);
        verify(categoryRepository).save(self);
    }

    private ClauseCategory category(Long id, String name) {
        ClauseCategory category = new ClauseCategory();
        category.setId(id);
        category.setName(name);
        return category;
    }

    private ClauseCategory categoryWithParent(Long id, String name, Long parentId) {
        ClauseCategory category = category(id, name);
        category.setParentId(parentId);
        return category;
    }
}
