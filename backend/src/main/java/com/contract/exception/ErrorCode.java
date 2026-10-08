package com.contract.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

/**
 * 统一错误码枚举
 */
@Getter
public enum ErrorCode {

    SUCCESS("0000", "操作成功", HttpStatus.OK),

    BAD_REQUEST("4000", "请求参数错误", HttpStatus.BAD_REQUEST),
    INVALID_PARAMETER("4001", "参数验证失败", HttpStatus.BAD_REQUEST),
    MISSING_PARAMETER("4002", "缺少必需参数", HttpStatus.BAD_REQUEST),
    PARAM_TYPE_MISMATCH("4003", "参数类型不匹配", HttpStatus.BAD_REQUEST),

    UNAUTHORIZED("4100", "未授权访问", HttpStatus.UNAUTHORIZED),
    TOKEN_EXPIRED("4101", "令牌已过期", HttpStatus.UNAUTHORIZED),
    TOKEN_INVALID("4102", "令牌无效", HttpStatus.UNAUTHORIZED),
    LOGIN_FAILED("4103", "登录失败", HttpStatus.UNAUTHORIZED),
    ACCOUNT_DISABLED("4104", "账户已禁用", HttpStatus.UNAUTHORIZED),
    ACCOUNT_LOCKED("4105", "账户已锁定", HttpStatus.UNAUTHORIZED),

    FORBIDDEN("4300", "禁止访问", HttpStatus.FORBIDDEN),
    PERMISSION_DENIED("4301", "权限不足", HttpStatus.FORBIDDEN),
    DATA_SCOPE_DENIED("4302", "数据权限不足", HttpStatus.FORBIDDEN),

    NOT_FOUND("4400", "资源不存在", HttpStatus.NOT_FOUND),
    USER_NOT_FOUND("4401", "用户不存在", HttpStatus.NOT_FOUND),
    CONTRACT_NOT_FOUND("4402", "合同不存在", HttpStatus.NOT_FOUND),
    WORKFLOW_NOT_FOUND("4403", "流程不存在", HttpStatus.NOT_FOUND),

    CONFLICT("4900", "资源冲突", HttpStatus.CONFLICT),
    DATA_EXISTS("4901", "数据已存在", HttpStatus.CONFLICT),
    VERSION_CONFLICT("4902", "数据版本冲突", HttpStatus.CONFLICT),

    INTERNAL_ERROR("5000", "服务器内部错误", HttpStatus.INTERNAL_SERVER_ERROR),
    DATABASE_ERROR("5001", "数据库操作失败", HttpStatus.INTERNAL_SERVER_ERROR),
    FILE_ERROR("5002", "文件操作失败", HttpStatus.INTERNAL_SERVER_ERROR),
    WORKFLOW_ERROR("5003", "流程引擎错误", HttpStatus.INTERNAL_SERVER_ERROR),

    SERVICE_UNAVAILABLE("5030", "服务暂不可用", HttpStatus.SERVICE_UNAVAILABLE),
    RATE_LIMIT_EXCEEDED("5031", "请求频率超限", HttpStatus.SERVICE_UNAVAILABLE);

    private final String code;
    private final String message;
    private final HttpStatus status;

    ErrorCode(String code, String message, HttpStatus status) {
        this.code = code;
        this.message = message;
        this.status = status;
    }

    public BusinessException toException() {
        return new BusinessException(this.status, this.code, this.message);
    }

    public BusinessException toException(String detailMessage) {
        return new BusinessException(this.status, this.code, this.message + ": " + detailMessage);
    }
}
