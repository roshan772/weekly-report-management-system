package com.weeklyreport.weeklyreport.controller;


import com.weeklyreport.weeklyreport.dto.response.DashboardSummaryResponse;
import com.weeklyreport.weeklyreport.service.DashboardService;


import lombok.RequiredArgsConstructor;


import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;



@RestController
@RequestMapping("/api/manager/dashboard")
@RequiredArgsConstructor
public class DashboardController {



    private final DashboardService service;





    @GetMapping("/summary")
    public ResponseEntity<DashboardSummaryResponse> summary(){


        return ResponseEntity.ok(

                service.summary()

        );


    }



}