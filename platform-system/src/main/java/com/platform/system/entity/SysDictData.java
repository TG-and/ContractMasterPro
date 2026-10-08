package com.platform.system.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "sys_dict_data")
public class SysDictData {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "dict_id")
    private Long dictId;

    @Column(name = "label", length = 100)
    private String label;  // 显示标签

    @Column(name = "value", length = 100)
    private String value;  // 值

    @Column(name = "sort")
    private Integer sort = 0;

    @Column(name = "status")
    private Integer status = 1;
}
