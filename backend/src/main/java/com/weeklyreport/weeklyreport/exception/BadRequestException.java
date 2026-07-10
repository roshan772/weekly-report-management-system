package com.weeklyreport.weeklyreport.exception;

//Used for invalid request(Email already Exist,Duplicate report,Invalid date range)
public class BadRequestException extends RuntimeException {
    public BadRequestException(String message) {
        super(message);
    }
}
