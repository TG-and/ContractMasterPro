-- backend/src/main/resources/db/migration/V2__init_system_config.sql
-- 系统配置和按钮权限初始化脚本

-- 系统配置表
CREATE TABLE IF NOT EXISTS sys_config (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    config_key VARCHAR(100) NOT NULL UNIQUE,
    config_name VARCHAR(200) NOT NULL,
    config_type VARCHAR(50),
    config_value TEXT,
    description VARCHAR(500),
    status INT DEFAULT 1,
    sort INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 按钮权限表
CREATE TABLE IF NOT EXISTS sys_permission (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    menu_id BIGINT,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(50) NOT NULL UNIQUE,
    type VARCHAR(20),
    sort INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 修改sys_role_menu表添加按钮权限字段
ALTER TABLE sys_role_menu ADD COLUMN IF NOT EXISTS button_permissions TEXT COMMENT '按钮权限JSON';

-- 初始化默认配置
INSERT INTO sys_config (config_key, config_name, config_type, config_value, description, sort) VALUES
('ai.api_url', 'AI服务地址', 'text', 'http://localhost:11434/v1/chat/completions', 'AI服务API地址', 1),
('ai.api_key', 'AI服务密钥', 'text', '', 'AI服务密钥', 2),
('ai.default_model', '默认模型', 'text', 'qwen2.5', '默认使用的AI模型', 3),
('ai.timeout', '超时时间(秒)', 'number', '30', 'AI请求超时时间', 4),
('approval.timeout_hours', '审批超时时间', 'number', '72', '审批超时时间（小时）', 10),
('approval.reminder_interval', '催办间隔', 'number', '24', '自动催办间隔（小时）', 11),
('approval.max_reject_count', '允许驳回次数', 'number', '3', '最大驳回次数', 12),
('approval.reject_action', '驳回后处理', 'text', 'back_to_draft', '驳回后动作', 13),
('file.max_size', '文件大小限制', 'number', '50', '最大上传文件大小（MB）', 20),
('file.allowed_types', '允许文件类型', 'text', 'doc,docx,pdf', '允许上传的文件类型', 21),
('file.storage_path', '存储路径', 'text', '/data/contracts', '文件存储路径', 22)
ON DUPLICATE KEY UPDATE config_value=VALUES(config_value);

-- 初始化按钮权限
INSERT INTO sys_permission (code, name, type, sort) VALUES
('contract:view', '查看合同', 'button', 1),
('contract:add', '新增合同', 'button', 2),
('contract:edit', '编辑合同', 'button', 3),
('contract:delete', '删除合同', 'button', 4),
('contract:export', '导出合同', 'button', 5),
('contract:submit', '提交审批', 'button', 6),
('contract:approve', '审批合同', 'button', 7),
('contract:reject', '驳回合同', 'button', 8),
('system:user:create', '新增用户', 'button', 10),
('system:user:edit', '编辑用户', 'button', 11),
('system:user:delete', '删除用户', 'button', 12),
('system:role:create', '新增角色', 'button', 20),
('system:role:update', '更新角色', 'button', 21),
('system:role:delete', '删除角色', 'button', 22),
('system:menu:create', '新增菜单', 'button', 30),
('system:menu:update', '更新菜单', 'button', 31),
('system:menu:delete', '删除菜单', 'button', 32),
('system:config:create', '新增配置', 'button', 40),
('system:config:update', '更新配置', 'button', 41),
('system:config:delete', '删除配置', 'button', 42)
ON DUPLICATE KEY UPDATE name=VALUES(name);
