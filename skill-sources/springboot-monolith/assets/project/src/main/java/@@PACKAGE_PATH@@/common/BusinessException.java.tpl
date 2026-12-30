package @@PACKAGE@@.common;

import lombok.Getter;

@Getter
public class BusinessException extends RuntimeException {

    private final int code;

    public BusinessException(ResultFailEnum error) {
        this(error.getCode(), error.getMessage());
    }

    public BusinessException(String message) {
        this(ResultFailEnum.PARAMETER_ERROR.getCode(), message);
    }

    public BusinessException(int code, String message) {
        super(message);
        this.code = code;
    }
}
