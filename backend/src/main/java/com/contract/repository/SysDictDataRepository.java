package com.contract.repository;

import com.contract.entity.SysDictData;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SysDictDataRepository extends JpaRepository<SysDictData, Long> {
    List<SysDictData> findByDictId(Long dictId);
    List<SysDictData> findByDictIdOrderBySort(Long dictId);
}
