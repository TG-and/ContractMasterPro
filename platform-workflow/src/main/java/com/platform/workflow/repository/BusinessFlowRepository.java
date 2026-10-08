package com.platform.workflow.repository;

import com.platform.workflow.entity.BusinessFlow;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BusinessFlowRepository extends JpaRepository<BusinessFlow, Long> {

    List<BusinessFlow> findAllByStatus(Integer status);

    Optional<BusinessFlow> findByBusinessKey(String businessKey);

    boolean existsByBusinessKey(String businessKey);

    boolean existsByBusinessKeyAndIdNot(String businessKey, Long id);
}
