package com.platform.common.dto;

import lombok.Data;
import org.springframework.data.domain.Page;

import java.io.Serializable;
import java.util.List;

/**
 * 分页响应结果
 */
@Data
public class PageResponse<T> implements Serializable {

    private static final long serialVersionUID = 1L;

    private List<T> content;

    private long totalElements;

    private int totalPages;

    private int size;

    private int number;

    private boolean first;

    private boolean last;

    private boolean empty;

    public static <T> PageResponse<T> of(Page<T> page) {
        PageResponse<T> response = new PageResponse<>();
        response.setContent(page.getContent());
        response.setTotalElements(page.getTotalElements());
        response.setTotalPages(page.getTotalPages());
        response.setSize(page.getSize());
        response.setNumber(page.getNumber());
        response.setFirst(page.isFirst());
        response.setLast(page.isLast());
        response.setEmpty(page.isEmpty());
        return response;
    }

    public static <T> PageResponse<T> of(List<T> content, long totalElements, int totalPages, int size, int number) {
        PageResponse<T> response = new PageResponse<>();
        response.setContent(content);
        response.setTotalElements(totalElements);
        response.setTotalPages(totalPages);
        response.setSize(size);
        response.setNumber(number);
        response.setFirst(number == 0);
        response.setLast(number >= totalPages - 1);
        response.setEmpty(content.isEmpty());
        return response;
    }
}
