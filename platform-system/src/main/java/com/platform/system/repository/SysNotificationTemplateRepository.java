package com.platform.system.repository;

import com.platform.system.entity.SysNotificationTemplate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SysNotificationTemplateRepository extends JpaRepository<SysNotificationTemplate, Long> {

    Optional<SysNotificationTemplate> findByTemplateKeyAndLocale(String templateKey, String locale);

    boolean existsByTemplateKeyAndLocale(String templateKey, String locale);

    List<SysNotificationTemplate> findAllByOrderByTemplateKeyAscLocaleAsc();

    List<SysNotificationTemplate> findByLocaleOrderByTemplateKeyAsc(String locale);
}
