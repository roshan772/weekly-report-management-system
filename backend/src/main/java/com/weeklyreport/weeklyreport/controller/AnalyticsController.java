package com.weeklyreport.weeklyreport.controller;


import com.weeklyreport.weeklyreport.service.AnalyticsService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/manager/analytics")
@RequiredArgsConstructor
public class AnalyticsController {



    private final AnalyticsService analyticsService;





    @GetMapping("/task-trend")
    public ResponseEntity<?> taskTrend(){


        return ResponseEntity.ok(

                analyticsService.taskTrend()

        );


    }







    @GetMapping("/member-status")
    public ResponseEntity<?> memberStatus(){


        return ResponseEntity.ok(

                analyticsService.memberSubmission()

        );


    }







    @GetMapping("/projects")
    public ResponseEntity<?> projects(){


        return ResponseEntity.ok(

                analyticsService.projectWorkload()

        );


    }







    @GetMapping("/activity")
    public ResponseEntity<?> activity(){


        return ResponseEntity.ok(

                analyticsService.activity()

        );


    }



}