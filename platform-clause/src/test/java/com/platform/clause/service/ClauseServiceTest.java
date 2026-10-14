package com.platform.clause.service;

import com.platform.clause.dto.ClauseRequest;
import com.platform.clause.entity.Clause;
import com.platform.clause.repository.ClauseCategoryRepository;
import com.platform.clause.repository.ClauseRepository;
import com.platform.common.exception.BusinessException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * {@link ClauseService} 单测：编号唯一、必填校验、分类存在性、启用停用、版本复制、逻辑删除、过滤委派。
 */
@SuppressWarnings("unchecked")
class ClauseServiceTest {

    private ClauseRepository clauseRepository;
    private ClauseCategoryRepository categoryRepository;
    private ClauseService service;

    @BeforeEach
    void setUp() {
        clauseRepository = mock(ClauseRepository.class);
        categoryRepository = mock(ClauseCategoryRepository.class);
        service = new ClauseService(clauseRepository, categoryRepository);
    }

    // ==================== 新增校验 ====================

    @Test
    void createRejectsMissingClauseNo() {
        ClauseRequest request = request("  ", "标题", "正文", "zh-CN");
        assertThatThrownBy(() -> service.create(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("编号不能为空");
        verify(clauseRepository, never()).save(any(Clause.class));
    }

    @Test
    void createRejectsMissingTitle() {
        ClauseRequest request = request("LB-001", "  ", "正文", "zh-CN");
        assertThatThrownBy(() -> service.create(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("标题不能为空");
    }

    @Test
    void createRejectsMissingContent() {
        ClauseRequest request = request("LB-001", "标题", null, "zh-CN");
        assertThatThrownBy(() -> service.create(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("正文不能为空");
    }

    @Test
    void createRejectsMissingLocale() {
        ClauseRequest request = request("LB-001", "标题", "正文", "");
        assertThatThrownBy(() -> service.create(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("语言不能为空");
    }

    @Test
    void createRejectsDuplicateClauseNo() {
        ClauseRequest request = request("LB-001", "标题", "正文", "zh-CN");
        when(clauseRepository.existsByClauseNoAndDeletedFalse("LB-001")).thenReturn(true);

        assertThatThrownBy(() -> service.create(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("编号已存在");
        verify(clauseRepository, never()).save(any(Clause.class));
    }

    @Test
    void createRejectsUnknownCategory() {
        ClauseRequest request = request("LB-002", "标题", "正文", "zh-CN");
        request.setCategoryId(99L);
        when(clauseRepository.existsByClauseNoAndDeletedFalse("LB-002")).thenReturn(false);
        when(categoryRepository.findByIdAndDeletedFalse(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.create(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("分类不存在");
        verify(clauseRepository, never()).save(any(Clause.class));
    }

    @Test
    void createAppliesDefaultsAndSaves() {
        ClauseRequest request = request("  LB-003  ", "  标准保密条款  ", "正文", "zh-CN");
        request.setJurisdiction("cn");
        request.setTags("  保密,合规  ");
        when(clauseRepository.existsByClauseNoAndDeletedFalse("LB-003")).thenReturn(false);
        when(clauseRepository.save(any(Clause.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Clause created = service.create(request);

        assertThat(created.getClauseNo()).isEqualTo("LB-003");
        assertThat(created.getTitle()).isEqualTo("标准保密条款");
        assertThat(created.getVersionNo()).isEqualTo(1);
        assertThat(created.getStatus()).isEqualTo(1);
        assertThat(created.getDeleted()).isFalse();
        assertThat(created.getJurisdiction()).isEqualTo("CN");
        assertThat(created.getTags()).isEqualTo("保密,合规");
        verify(clauseRepository).save(created);
    }

    // ==================== 修改 ====================

    @Test
    void updateRejectsDuplicateClauseNoExcludingSelf() {
        Clause existing = existing(5L, "LB-OLD", 1, 1);
        when(clauseRepository.findByIdAndDeletedFalse(5L)).thenReturn(Optional.of(existing));
        when(clauseRepository.existsByClauseNoAndDeletedFalseAndIdNot("LB-DUP", 5L)).thenReturn(true);

        assertThatThrownBy(() -> service.update(5L, request("LB-DUP", "标题", "正文", "zh-CN")))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("编号已存在");
        verify(clauseRepository, never()).save(any(Clause.class));
    }

    @Test
    void updateAppliesChangesAndSaves() {
        Clause existing = existing(5L, "LB-OLD", 1, 1);
        when(clauseRepository.findByIdAndDeletedFalse(5L)).thenReturn(Optional.of(existing));
        when(clauseRepository.existsByClauseNoAndDeletedFalseAndIdNot("LB-NEW", 5L)).thenReturn(false);
        when(clauseRepository.save(any(Clause.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Clause updated = service.update(5L, request("LB-NEW", "新标题", "新正文", "en-US"));

        assertThat(updated.getClauseNo()).isEqualTo("LB-NEW");
        assertThat(updated.getTitle()).isEqualTo("新标题");
        assertThat(updated.getContent()).isEqualTo("新正文");
        assertThat(updated.getLocale()).isEqualTo("en-US");
    }

    @Test
    void updateRejectsWhenClauseNotFound() {
        when(clauseRepository.findByIdAndDeletedFalse(404L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> service.update(404L, request("LB-X", "t", "c", "zh-CN")))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("条款不存在");
    }

    // ==================== 状态 ====================

    @Test
    void updateStatusRejectsInvalidValue() {
        assertThatThrownBy(() -> service.updateStatus(1L, 5))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("状态值非法");
        verify(clauseRepository, never()).save(any(Clause.class));
    }

    @Test
    void updateStatusTogglesAndSaves() {
        Clause existing = existing(3L, "LB-003", 1, 1);
        when(clauseRepository.findByIdAndDeletedFalse(3L)).thenReturn(Optional.of(existing));
        when(clauseRepository.save(any(Clause.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Clause toggled = service.updateStatus(3L, 0);

        assertThat(toggled.getStatus()).isZero();
        verify(clauseRepository).save(existing);
    }

    // ==================== 版本复制 ====================

    @Test
    void copyAsNewVersionIncrementsVersionAndDisables() {
        Clause source = existing(9L, "LB-009", 1, 1);
        source.setContent("原始正文");
        source.setLocale("zh-CN");
        source.setJurisdiction("CN");
        when(clauseRepository.findByIdAndDeletedFalse(9L)).thenReturn(Optional.of(source));
        when(clauseRepository.existsByClauseNoAndDeletedFalse("LB-009-v2")).thenReturn(false);
        when(clauseRepository.save(any(Clause.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Clause copy = service.copyAsNewVersion(9L);

        assertThat(copy.getVersionNo()).isEqualTo(2);
        assertThat(copy.getClauseNo()).isEqualTo("LB-009-v2");
        assertThat(copy.getStatus()).isZero();
        assertThat(copy.getTitle()).isEqualTo(source.getTitle());
        assertThat(copy.getContent()).isEqualTo("原始正文");
    }

    @Test
    void copyAsNewVersionAvoidsClauseNoCollision() {
        Clause source = existing(9L, "LB-009", 2, 1);
        when(clauseRepository.findByIdAndDeletedFalse(9L)).thenReturn(Optional.of(source));
        when(clauseRepository.existsByClauseNoAndDeletedFalse("LB-009-v3")).thenReturn(true);
        when(clauseRepository.existsByClauseNoAndDeletedFalse("LB-009-v3-1")).thenReturn(false);
        when(clauseRepository.save(any(Clause.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Clause copy = service.copyAsNewVersion(9L);

        assertThat(copy.getVersionNo()).isEqualTo(3);
        assertThat(copy.getClauseNo()).isEqualTo("LB-009-v3-1");
    }

    // ==================== 逻辑删除 ====================

    @Test
    void deletePerformsLogicalDeleteAndNeverPhysicalDelete() {
        Clause existing = existing(7L, "LB-007", 1, 1);
        when(clauseRepository.findByIdAndDeletedFalse(7L)).thenReturn(Optional.of(existing));
        when(clauseRepository.save(any(Clause.class))).thenAnswer(invocation -> invocation.getArgument(0));

        service.delete(7L);

        assertThat(existing.getDeleted()).isTrue();
        assertThat(existing.getStatus()).isZero();
        verify(clauseRepository).save(existing);
        verify(clauseRepository, never()).delete(any(Clause.class));
        verify(clauseRepository, never()).deleteById(anyLong());
    }

    @Test
    void getThrowsWhenClauseNotFound() {
        when(clauseRepository.findByIdAndDeletedFalse(404L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> service.get(404L))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("条款不存在");
    }

    // ==================== 过滤 ====================

    @Test
    void searchDelegatesToRepositoryWithSpecificationAndPageable() {
        Clause hit = existing(1L, "LB-001", 1, 1);
        Page<Clause> page = new PageImpl<>(List.of(hit));
        when(clauseRepository.findAll(any(Specification.class), any(Pageable.class))).thenReturn(page);

        Page<Clause> result = service.search("gdpr", 2L, "zh-CN", "CN", 1, PageRequest.of(0, 10));

        assertThat(result.getTotalElements()).isEqualTo(1);
        assertThat(result.getContent()).containsExactly(hit);
        verify(clauseRepository).findAll(any(Specification.class), any(Pageable.class));
    }

    @Test
    void searchWithNoFiltersStillUsesSpecification() {
        when(clauseRepository.findAll(any(Specification.class), any(Pageable.class)))
                .thenReturn(new PageImpl<>(List.of()));

        Page<Clause> result = service.search(null, null, null, null, null, PageRequest.of(0, 10));

        assertThat(result.getTotalElements()).isZero();
        verify(clauseRepository).findAll(any(Specification.class), any(Pageable.class));
    }

    // ==================== helpers ====================

    private ClauseRequest request(String clauseNo, String title, String content, String locale) {
        ClauseRequest request = new ClauseRequest();
        request.setClauseNo(clauseNo);
        request.setTitle(title);
        request.setContent(content);
        request.setLocale(locale);
        return request;
    }

    private Clause existing(Long id, String clauseNo, int versionNo, int status) {
        Clause clause = new Clause();
        clause.setId(id);
        clause.setClauseNo(clauseNo);
        clause.setTitle("标题-" + clauseNo);
        clause.setContent("正文");
        clause.setLocale("zh-CN");
        clause.setVersionNo(versionNo);
        clause.setStatus(status);
        return clause;
    }
}
