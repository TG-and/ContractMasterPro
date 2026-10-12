package com.platform.system.repository;

import com.platform.system.entity.SysCurrency;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SysCurrencyRepository extends JpaRepository<SysCurrency, Long> {

    Optional<SysCurrency> findByCode(String code);

    boolean existsByCode(String code);

    List<SysCurrency> findByEnabledTrueOrderBySortOrderAscCodeAsc();

    List<SysCurrency> findAllByOrderBySortOrderAscCodeAsc();
}
