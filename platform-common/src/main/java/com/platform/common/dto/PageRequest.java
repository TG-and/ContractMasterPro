package com.platform.common.dto;

import lombok.Data;

import java.io.Serializable;

/**
 * 分页请求参数
 */
@Data
public class PageRequest implements Serializable {

    private static final long serialVersionUID = 1L;

    private int page = 0;

    private int size = 20;

    private String sort;

    private String direction = "DESC";

    private String keyword;

    public int getPage() {
        return Math.max(0, page);
    }

    public int getSize() {
        return Math.min(Math.max(1, size), 100);
    }

    public org.springframework.data.domain.Pageable toPageable() {
        if (sort != null && !sort.isEmpty()) {
            org.springframework.data.domain.Sort.Direction dir = 
                "ASC".equalsIgnoreCase(direction) 
                    ? org.springframework.data.domain.Sort.Direction.ASC 
                    : org.springframework.data.domain.Sort.Direction.DESC;
            return org.springframework.data.domain.PageRequest.of(getPage(), getSize(), dir, sort);
        }
        return org.springframework.data.domain.PageRequest.of(getPage(), getSize());
    }
}
