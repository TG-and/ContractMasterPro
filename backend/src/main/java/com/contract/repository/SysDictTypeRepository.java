package com.contract.repository;

import com.contract.entity.SysDictType;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.List;

public interface SysDictTypeRepository extends JpaRepository<SysDictType, Long> {
    Optional<SysDictType> findByCode(String code);
    List<SysDictType> findByStatus(Integer status);
}
