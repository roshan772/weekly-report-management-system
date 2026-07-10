package com.weeklyreport.weeklyreport.dto.response;


import lombok.Builder;
import lombok.Data;



@Data
@Builder
public class DashboardSummaryResponse {


    private Long totalReports;


    private Long submittedReports;


    private Long pendingReports;


    private Double complianceRate;


    private Long openBlockers;


}