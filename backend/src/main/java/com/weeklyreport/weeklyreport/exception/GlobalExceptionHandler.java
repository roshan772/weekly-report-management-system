package com.weeklyreport.weeklyreport.exception;


import com.weeklyreport.weeklyreport.dto.response.ErrorResponse;


import jakarta.servlet.http.HttpServletRequest;


import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;


import org.springframework.web.bind.MethodArgumentNotValidException;

import org.springframework.web.bind.annotation.*;



import java.time.LocalDateTime;



@RestControllerAdvice
public class GlobalExceptionHandler {



    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(

            ResourceNotFoundException ex,

            HttpServletRequest request

    ){


        ErrorResponse response =
                ErrorResponse.builder()

                        .status(404)

                        .message(ex.getMessage())

                        .timestamp(LocalDateTime.now())

                        .path(request.getRequestURI())

                        .build();



        return ResponseEntity
                .status(HttpStatus.NOT_FOUND)
                .body(response);

    }






    @ExceptionHandler(BadRequestException.class)
    public ResponseEntity<ErrorResponse> handleBadRequest(

            BadRequestException ex,

            HttpServletRequest request

    ){


        ErrorResponse response =
                ErrorResponse.builder()

                        .status(400)

                        .message(ex.getMessage())

                        .timestamp(LocalDateTime.now())

                        .path(request.getRequestURI())

                        .build();



        return ResponseEntity
                .badRequest()
                .body(response);

    }







    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(

            MethodArgumentNotValidException ex,

            HttpServletRequest request

    ){


        String message =
                ex.getBindingResult()
                        .getFieldErrors()
                        .get(0)
                        .getDefaultMessage();



        ErrorResponse response =
                ErrorResponse.builder()

                        .status(400)

                        .message(message)

                        .timestamp(LocalDateTime.now())

                        .path(request.getRequestURI())

                        .build();



        return ResponseEntity
                .badRequest()
                .body(response);


    }






    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGeneral(

            Exception ex,

            HttpServletRequest request

    ){


        ErrorResponse response =
                ErrorResponse.builder()

                        .status(500)

                        .message(
                                "Internal server error"
                        )

                        .timestamp(
                                LocalDateTime.now()
                        )

                        .path(
                                request.getRequestURI()
                        )

                        .build();



        return ResponseEntity
                .status(500)
                .body(response);

    }



}