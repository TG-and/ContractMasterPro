package com.contract.repository;

import com.contract.entity.SysConfig;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface SysConfigRepository extends JpaRepository<SysConfig, Long> {
    Optional<SysConfig> findByConfigKey(String configKey);
    List<SysConfig> findByConfigType(String configType);
    List<SysConfig> findByStatus(Integer status);
    boolean existsByConfigKey(String configKey);
}
