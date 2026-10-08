package com.platform.system.service;

import com.platform.system.entity.SysDept;
import com.platform.system.repository.SysDeptRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

/**
 * 系统部门服务
 */
@Service
@RequiredArgsConstructor
public class SysDeptService {

    private final SysDeptRepository sysDeptRepository;

    /**
     * 获取所有部门（树形结构）
     */
    public List<SysDept> getAllDepts() {
        List<SysDept> depts = sysDeptRepository.findAllByOrderBySortAsc();
        return buildDeptTree(depts);
    }

    /**
     * 获取部门树
     */
    public List<SysDept> getDeptTree() {
        return getAllDepts();
    }

    /**
     * 获取所有部门（扁平列表）
     */
    public List<SysDept> getAllDeptsFlat() {
        return sysDeptRepository.findAllByOrderBySortAsc();
    }

    /**
     * 根据ID获取部门
     */
    public Optional<SysDept> getDeptById(Long id) {
        return sysDeptRepository.findById(id);
    }

    /**
     * 创建部门
     */
    @Transactional
    public SysDept createDept(SysDept dept) {
        // 校验名称不能为空
        if (dept.getName() == null || dept.getName().trim().isEmpty()) {
            throw new IllegalArgumentException("部门名称不能为空");
        }
        // 校验名称唯一性
        if (sysDeptRepository.existsByName(dept.getName())) {
            throw new IllegalArgumentException("部门名称已存在");
        }
        // 校验父部门是否存在（如果指定了父部门ID）
        if (dept.getParentId() != null && dept.getParentId() > 0) {
            if (!sysDeptRepository.existsById(dept.getParentId())) {
                throw new IllegalArgumentException("父部门不存在");
            }
        }
        // 设置默认排序
        if (dept.getSort() == null) {
            dept.setSort(0);
        }
        // 设置默认状态
        if (dept.getStatus() == null) {
            dept.setStatus(1);
        }
        return sysDeptRepository.save(dept);
    }

    /**
     * 更新部门
     */
    @Transactional
    public SysDept updateDept(Long id, SysDept dept) {
        SysDept existing = sysDeptRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("部门不存在"));

        // 校验名称
        if (dept.getName() != null) {
            if (dept.getName().trim().isEmpty()) {
                throw new IllegalArgumentException("部门名称不能为空");
            }
            // 校验名称唯一性（排除自身）
            if (sysDeptRepository.existsByNameAndIdNot(dept.getName(), id)) {
                throw new IllegalArgumentException("部门名称已存在");
            }
            existing.setName(dept.getName());
        }

        // 校验父部门
        if (dept.getParentId() != null) {
            // 校验不能设置自己为父部门
            if (dept.getParentId().equals(id)) {
                throw new IllegalArgumentException("不能设置自己为父部门");
            }
            // 校验父部门是否存在
            if (dept.getParentId() > 0 && !sysDeptRepository.existsById(dept.getParentId())) {
                throw new IllegalArgumentException("父部门不存在");
            }
            existing.setParentId(dept.getParentId());
        }

        // 更新其他字段
        if (dept.getPath() != null) {
            existing.setPath(dept.getPath());
        }

        if (dept.getSort() != null) {
            existing.setSort(dept.getSort());
        }

        if (dept.getLeaderUserId() != null) {
            existing.setLeaderUserId(dept.getLeaderUserId());
        }

        if (dept.getLeaderName() != null) {
            existing.setLeaderName(dept.getLeaderName());
        }

        if (dept.getPhone() != null) {
            existing.setPhone(dept.getPhone());
        }

        if (dept.getEmail() != null) {
            existing.setEmail(dept.getEmail());
        }

        if (dept.getStatus() != null) {
            existing.setStatus(dept.getStatus());
        }

        return sysDeptRepository.save(existing);
    }

    /**
     * 删除部门
     */
    @Transactional
    public void deleteDept(Long id) {
        if (!sysDeptRepository.existsById(id)) {
            throw new RuntimeException("部门不存在");
        }
        // 检查是否有子部门
        long childCount = sysDeptRepository.countByParentId(id);
        if (childCount > 0) {
            throw new RuntimeException("请先删除子部门");
        }
        sysDeptRepository.deleteById(id);
    }

    /**
     * 获取所有启用的部门
     */
    public List<SysDept> getEnabledDepts() {
        List<SysDept> depts = sysDeptRepository.findByStatusOrderBySortAsc(1);
        return buildDeptTree(depts);
    }

    /**
     * 获取部门及其子部门ID列表
     */
    public List<Long> getDeptAndChildrenIds(Long deptId) {
        List<Long> ids = new ArrayList<>();
        ids.add(deptId);

        // 递归获取所有子部门ID
        List<SysDept> children = sysDeptRepository.findByParentIdOrderBySortAsc(deptId);
        for (SysDept child : children) {
            ids.addAll(getDeptAndChildrenIds(child.getId()));
        }

        return ids;
    }

    /**
     * 构建部门树
     */
    private List<SysDept> buildDeptTree(List<SysDept> depts) {
        Map<Long, List<SysDept>> deptMap = depts.stream()
                .filter(d -> d.getParentId() != null && d.getParentId() > 0)
                .collect(Collectors.groupingBy(SysDept::getParentId));

        List<SysDept> rootDepts = depts.stream()
                .filter(d -> d.getParentId() == null || d.getParentId() == 0)
                .collect(Collectors.toList());

        // 按sort排序
        rootDepts.sort(Comparator.comparingInt(d -> d.getSort() != null ? d.getSort() : 0));

        // 递归设置子部门
        for (SysDept dept : rootDepts) {
            List<SysDept> children = deptMap.get(dept.getId());
            if (children != null && !children.isEmpty()) {
                children.sort(Comparator.comparingInt(d -> d.getSort() != null ? d.getSort() : 0));
                dept.setChildren(children);
                // 递归设置子部门的children
                buildDeptChildren(dept, deptMap);
            }
        }

        return rootDepts;
    }

    /**
     * 递归构建子部门树
     */
    private void buildDeptChildren(SysDept parent, Map<Long, List<SysDept>> deptMap) {
        List<SysDept> children = deptMap.get(parent.getId());
        if (children != null && !children.isEmpty()) {
            for (SysDept child : children) {
                List<SysDept> grandChildren = deptMap.get(child.getId());
                if (grandChildren != null && !grandChildren.isEmpty()) {
                    grandChildren.sort(Comparator.comparingInt(d -> d.getSort() != null ? d.getSort() : 0));
                    child.setChildren(grandChildren);
                    buildDeptChildren(child, deptMap);
                }
            }
        }
    }
}
