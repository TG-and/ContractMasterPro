package com.contract.constant;

/**
 * 平台常量定义
 */
public final class PlatformConstants {

    private PlatformConstants() {
    }

    public static final String DEFAULT_TENANT_ID = "default";

    public static final String SYSTEM_USER = "system";

    public static final String ANONYMOUS_USER = "anonymous";

    public static final int MAX_PAGE_SIZE = 100;

    public static final int DEFAULT_PAGE_SIZE = 20;

    public static final String REQUEST_ID_HEADER = "X-Request-Id";

    public static final String AUTHORIZATION_HEADER = "Authorization";

    public static final String BEARER_PREFIX = "Bearer ";

    public static final String CACHE_PREFIX = "contract:";

    public static final String DATE_FORMAT = "yyyy-MM-dd";

    public static final String DATETIME_FORMAT = "yyyy-MM-dd HH:mm:ss";

    public static final String TIME_FORMAT = "HH:mm:ss";

    public static final class Cache {
        public static final String USER = "user";
        public static final String ROLE = "role";
        public static final String MENU = "menu";
        public static final String PERMISSION = "permission";
        public static final String DICT = "dict";
        public static final String CONFIG = "config";
        public static final String WORKFLOW = "workflow";
    }

    public static final class Status {
        public static final String ENABLED = "ENABLED";
        public static final String DISABLED = "DISABLED";
        public static final String DELETED = "DELETED";
        public static final String ACTIVE = "ACTIVE";
        public static final String INACTIVE = "INACTIVE";
    }

    public static final class ContractStatus {
        public static final String DRAFT = "DRAFT";
        public static final String PENDING = "PENDING";
        public static final String APPROVED = "APPROVED";
        public static final String REJECTED = "REJECTED";
        public static final String EXECUTING = "EXECUTING";
        public static final String COMPLETED = "COMPLETED";
        public static final String TERMINATED = "TERMINATED";
    }

    public static final class WorkflowStatus {
        public static final String DRAFT = "DRAFT";
        public static final String PUBLISHED = "PUBLISHED";
        public static final String SUSPENDED = "SUSPENDED";
        public static final String ARCHIVED = "ARCHIVED";
    }

    public static final class ApprovalResult {
        public static final String APPROVED = "APPROVED";
        public static final String REJECTED = "REJECTED";
        public static final String RETURNED = "RETURNED";
        public static final String DELEGATED = "DELEGATED";
    }
}
