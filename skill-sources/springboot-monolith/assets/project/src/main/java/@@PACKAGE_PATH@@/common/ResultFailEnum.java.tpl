package @@PACKAGE@@.common;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum ResultFailEnum {
    NOT_FOUND(404, "请求地址不存在"),
    SERVER_ERROR(500, "服务器返回错误"),
    PARAMETER_ERROR(600, "请求参数错误"),
    MESSAGE_DATA_DUPLICATE(601, "信息已经存在");

    private final int code;
    private final String message;
}
