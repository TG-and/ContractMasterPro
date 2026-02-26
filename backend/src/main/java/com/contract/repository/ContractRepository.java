package com.contract.repository;

import com.contract.entity.Contract;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 合同数据访问层
 */
@Repository
public interface ContractRepository extends JpaRepository<Contract, Long> {

    /**
     * 根据关键词搜索合同
     */
    @Query("SELECT c FROM Contract c WHERE " +
           "c.title LIKE %:keyword% OR " +
           "c.contractNo LIKE %:keyword% OR " +
           "c.partyA LIKE %:keyword% OR " +
           "c.partyB LIKE %:keyword%")
    List<Contract> searchByKeyword(@Param("keyword") String keyword);

    /**
     * 分页查询所有合同
     */
    Page<Contract> findAll(Pageable pageable);
}
