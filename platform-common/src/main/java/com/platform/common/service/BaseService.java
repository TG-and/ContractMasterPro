package com.platform.common.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

/**
 * 基础服务接口
 * 提供标准CRUD操作
 */
public interface BaseService<T, ID> {

    JpaRepository<T, ID> getRepository();

    default T save(T entity) {
        return getRepository().save(entity);
    }

    default List<T> saveAll(List<T> entities) {
        return getRepository().saveAll(entities);
    }

    default Optional<T> findById(ID id) {
        return getRepository().findById(id);
    }

    default T getById(ID id) {
        return findById(id)
                .orElseThrow(() -> new RuntimeException("Entity not found with id: " + id));
    }

    default List<T> findAll() {
        return getRepository().findAll();
    }

    default Page<T> findAll(Pageable pageable) {
        return getRepository().findAll(pageable);
    }

    default void deleteById(ID id) {
        getRepository().deleteById(id);
    }

    default void delete(T entity) {
        getRepository().delete(entity);
    }

    default void deleteAll(List<T> entities) {
        getRepository().deleteAll(entities);
    }

    default long count() {
        return getRepository().count();
    }

    default boolean existsById(ID id) {
        return getRepository().existsById(id);
    }
}
