package com.contract.config;

import org.hibernate.dialect.H2Dialect;

/**
 * H2 1.4.200 兼容方言。
 *
 * <p>本项目 H2 依赖固定为 1.4.200，而 Hibernate 6.3 在启动时（ddl-auto=update 尤其明显）
 * 会读取 {@code INFORMATION_SCHEMA.SEQUENCES} 的 {@code START_VALUE} 列来判断已有序列，
 * 该列在 H2 1.4.200 中不存在；内存库因每次启动都是空的、没有序列行而侥幸不报错，
 * 一旦改为**文件型 H2**（重启后 Flowable 的序列仍在），第二次启动就会抛
 * {@code Column "start_value" not found} 导致启动失败。</p>
 *
 * <p>本项目所有 JPA 实体主键均为 {@link jakarta.persistence.GenerationType#IDENTITY}，
 * 不依赖数据库序列，因此安全地关闭 Hibernate 的序列元数据读取。</p>
 */
public class LegacyH2Dialect extends H2Dialect {

    @Override
    public String getQuerySequencesString() {
        return null;
    }
}
