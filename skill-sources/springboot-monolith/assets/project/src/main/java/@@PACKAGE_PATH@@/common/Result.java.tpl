package @@PACKAGE@@.common;

public record Result<T>(int code, String status, String message, T data) {

    public static <T> Result<T> ok() {
        return ok(null);
    }

    public static <T> Result<T> ok(T data) {
        return new Result<>(200, "success", "请求成功", data);
    }

    public static <T> Result<T> fail(String message) {
        return fail(ResultFailEnum.SERVER_ERROR.getCode(), message);
    }

    public static <T> Result<T> fail(ResultFailEnum error) {
        return fail(error.getCode(), error.getMessage());
    }

    public static <T> Result<T> fail(int code, String message) {
        return new Result<>(code, "error", message, null);
    }
}
