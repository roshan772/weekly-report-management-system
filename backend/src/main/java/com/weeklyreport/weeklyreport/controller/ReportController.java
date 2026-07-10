package com.weeklyreport.weeklyreport.controller;


import com.weeklyreport.weeklyreport.dto.request.ReportRequest;
import com.weeklyreport.weeklyreport.entity.User;
import com.weeklyreport.weeklyreport.entity.WeeklyReport;
import com.weeklyreport.weeklyreport.repository.UserRepository;
import com.weeklyreport.weeklyreport.service.ReportService;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;


import java.util.List;



@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {



    private final ReportService reportService;

    private final UserRepository userRepository;





    private User getCurrentUser(
            Authentication authentication
    ){


        return userRepository
                .findByEmail(
                        authentication.getName()
                )

                .orElseThrow();


    }







    @PostMapping
    public ResponseEntity<WeeklyReport> create(

            @Valid
            @RequestBody ReportRequest request,

            Authentication authentication

    ){


        return ResponseEntity.ok(

                reportService.createReport(

                        request,

                        getCurrentUser(authentication)
                                .getId()

                )

        );


    }







    @PutMapping("/{id}")
    public ResponseEntity<WeeklyReport> update(

            @PathVariable Long id,

            @Valid
            @RequestBody ReportRequest request,

            Authentication authentication

    ){


        return ResponseEntity.ok(

                reportService.updateReport(

                        id,

                        request,

                        getCurrentUser(authentication)
                                .getId()

                )

        );


    }







    @GetMapping("/my")
    public ResponseEntity<List<WeeklyReport>> myReports(

            Authentication authentication

    ){


        return ResponseEntity.ok(

                reportService.getMyReports(

                        getCurrentUser(authentication)
                                .getId()

                )

        );


    }







    @PatchMapping("/{id}/submit")
    public ResponseEntity<WeeklyReport> submit(

            @PathVariable Long id,

            Authentication authentication

    ){


        return ResponseEntity.ok(

                reportService.submitReport(

                        id,

                        getCurrentUser(authentication)
                                .getId()

                )

        );


    }








    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(

            @PathVariable Long id,

            Authentication authentication

    ){


        reportService.deleteReport(

                id,

                getCurrentUser(authentication)
                        .getId()

        );


        return ResponseEntity.ok(
                "Deleted successfully"
        );


    }


}