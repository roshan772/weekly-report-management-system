package com.weeklyreport.weeklyreport.controller;



import com.weeklyreport.weeklyreport.entity.WeeklyReport;
import com.weeklyreport.weeklyreport.service.ReportService;


import lombok.RequiredArgsConstructor;


import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;


import java.time.LocalDate;
import java.util.List;



@RestController
@RequestMapping("/api/manager/reports")
@RequiredArgsConstructor
public class ManagerReportController {



    private final ReportService reportService;







    // ALL REPORTS WITH FILTERS

    @GetMapping
    public ResponseEntity<List<WeeklyReport>> getReports(


            @RequestParam(required = false)
            Long userId,


            @RequestParam(required = false)
            Long projectId,


            @RequestParam(required = false)
            LocalDate startDate,


            @RequestParam(required = false)
            LocalDate endDate


    ){



        return ResponseEntity.ok(

                reportService.filterReports(

                        userId,

                        projectId,

                        startDate,

                        endDate

                )

        );


    }







    // SUBMITTED REPORTS

    @GetMapping("/pending")
    public ResponseEntity<List<WeeklyReport>> pending(){


        return ResponseEntity.ok(

                reportService.getPendingReports()

        );


    }








    // APPROVE

    @PatchMapping("/{id}/approve")
    public ResponseEntity<WeeklyReport> approve(

            @PathVariable Long id

    ){


        return ResponseEntity.ok(

                reportService.approveReport(id)

        );


    }







    // REJECT

    @PatchMapping("/{id}/reject")
    public ResponseEntity<WeeklyReport> reject(

            @PathVariable Long id

    ){


        return ResponseEntity.ok(

                reportService.rejectReport(id)

        );


    }



}