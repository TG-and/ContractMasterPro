package com.platform.system.repository;

import com.platform.system.entity.SysDictData;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SysDictDataRepository extends JpaRepository<SysDictData, Long> {
    List<SysDictData> findByDictId(Long dictId);
    List<SysDictData> findByDictIdOrderBySort(Long dictId);
}
