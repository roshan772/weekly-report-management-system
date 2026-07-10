package com.weeklyreport.weeklyreport.service;


import com.weeklyreport.weeklyreport.dto.response.DashboardSummaryResponse;
import com.weeklyreport.weeklyreport.entity.WeeklyReport;
import com.weeklyreport.weeklyreport.entity.enums.ReportStatus;
import com.weeklyreport.weeklyreport.repository.WeeklyReportRepository;


import lombok.RequiredArgsConstructor;


import org.springframework.stereotype.Service;


import java.time.LocalDate;
import java.util.List;



@Service
@RequiredArgsConstructor
public class DashboardService {



    private final WeeklyReportRepository repository;





    public DashboardSummaryResponse summary(){



        LocalDate today =
                LocalDate.now();



        LocalDate weekStart =
                today.minusDays(
                        today.getDayOfWeek()
                                .getValue() - 1
                );




        List<WeeklyReport> reports =
                repository.findByWeekStartDate(
                        weekStart
                );






        long totalReports =
                reports.size();




        long submittedReports =
                reports.stream()

                        .filter(
                                report ->
                                        report.getStatus()
                                                == ReportStatus.SUBMITTED
                        )

                        .count();






        long pendingReports =
                reports.stream()

                        .filter(
                                report ->
                                        report.getStatus()
                                                == ReportStatus.DRAFT
                        )

                        .count();








        long openBlockers =
                reports.stream()

                        .filter(
                                report ->
                                        report.getBlockers()!=null
                                                &&
                                                !report.getBlockers()
                                                        .isBlank()
                        )

                        .count();







        double complianceRate = 0;


        if(totalReports > 0){


            complianceRate =
                    (submittedReports * 100.0)
                            /
                            totalReports;


        }








        return DashboardSummaryResponse.builder()


                .totalReports(
                        totalReports
                )


                .submittedReports(
                        submittedReports
                )


                .pendingReports(
                        pendingReports
                )


                .complianceRate(
                        complianceRate
                )


                .openBlockers(
                        openBlockers
                )


                .build();



    }



}