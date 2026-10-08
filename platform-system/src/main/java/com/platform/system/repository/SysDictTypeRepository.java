package com.platform.system.repository;

import com.platform.system.entity.SysDictType;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.List;

public interface SysDictTypeRepository extends JpaRepository<SysDictType, Long> {
    Optional<SysDictType> findByCode(String code);
    List<SysDictType> findByStatus(Integer status);
}
