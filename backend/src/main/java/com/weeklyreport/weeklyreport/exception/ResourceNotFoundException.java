package com.weeklyreport.weeklyreport.exception;


//Used when data does not exist.user,project,Report not Found
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
