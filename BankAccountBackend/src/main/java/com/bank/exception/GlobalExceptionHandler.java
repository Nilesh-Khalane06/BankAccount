package com.bank.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(AccountNotFoundException.class)
    public ResponseEntity<ErrorResponse> accountNotfoundExceptionhandler(AccountNotFoundException ex){
        return buildResponse(ex.getMessage(),HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(UserNotExistException.class)
    public ResponseEntity<ErrorResponse> usernotfoundExceptionhandler(UserNotExistException ex){
        return buildResponse(ex.getMessage(),HttpStatus.NOT_FOUND);
    }


    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> exceptionHandler(Exception ex){
        ErrorResponse error = new ErrorResponse("Internal Server Error",HttpStatus.INTERNAL_SERVER_ERROR.value(), LocalDateTime.now());
        return  new ResponseEntity<>(error,HttpStatus.INTERNAL_SERVER_ERROR);
    }

    public ResponseEntity<ErrorResponse> buildResponse(String msg, HttpStatus status){
        ErrorResponse error = new ErrorResponse(msg,status.value(),LocalDateTime.now());
        return new ResponseEntity<>(error,status);
    }

}
