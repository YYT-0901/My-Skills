package @@PACKAGE@@.web;

import @@PACKAGE@@.common.BusinessException;
import @@PACKAGE@@.common.Result;
import @@PACKAGE@@.common.ResultFailEnum;
import jakarta.validation.ConstraintViolationException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

@RestControllerAdvice
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

    private static final Logger LOG = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    @ExceptionHandler(BusinessException.class)
    ResponseEntity<Result<Void>> business(BusinessException ex) {
        int status = switch (ex.getCode()) {
            case 404 -> 404;
            case 500 -> 500;
            case 601 -> 409;
            default -> 400;
        };
        return ResponseEntity.status(status).body(Result.fail(ex.getCode(), ex.getMessage()));
    }

    @ExceptionHandler(DuplicateKeyException.class)
    ResponseEntity<Result<Void>> duplicate() {
        return ResponseEntity.status(409).body(Result.fail(ResultFailEnum.MESSAGE_DATA_DUPLICATE));
    }

    @ExceptionHandler({BindException.class, ConstraintViolationException.class})
    ResponseEntity<Result<Void>> invalid() {
        return ResponseEntity.badRequest().body(Result.fail(ResultFailEnum.PARAMETER_ERROR));
    }

    @Override
    protected ResponseEntity<Object> createResponseEntity(
            Object body, HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        // 保留框架生成的 HTTP 状态和响应头，业务码只写入响应体。
        ResultFailEnum error = switch (status.value()) {
            case 404 -> ResultFailEnum.NOT_FOUND;
            case 409 -> ResultFailEnum.MESSAGE_DATA_DUPLICATE;
            default -> status.is4xxClientError()
                    ? ResultFailEnum.PARAMETER_ERROR : ResultFailEnum.SERVER_ERROR;
        };
        return new ResponseEntity<>(Result.fail(error), headers, status);
    }

    @ExceptionHandler(Exception.class)
    ResponseEntity<Result<Void>> unexpected(Exception ex) {
        LOG.error("处理请求时发生未预期的异常", ex);
        return ResponseEntity.internalServerError().body(Result.fail(ResultFailEnum.SERVER_ERROR));
    }
}
