package com.weeklyreport.weeklyreport.service;


import com.weeklyreport.weeklyreport.dto.response.*;
import com.weeklyreport.weeklyreport.entity.WeeklyReport;
import com.weeklyreport.weeklyreport.entity.enums.ReportStatus;
import com.weeklyreport.weeklyreport.repository.WeeklyReportRepository;


import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;


import java.util.*;
import java.util.stream.Collectors;



@Service
@RequiredArgsConstructor
public class AnalyticsService {



    private final WeeklyReportRepository reportRepository;





    public List<TaskTrendResponse> taskTrend(){


        Map<String,Long> data =
                reportRepository.findAll()
                        .stream()

                        .collect(
                                Collectors.groupingBy(

                                        r -> r.getWeekStartDate()
                                                .toString(),

                                        Collectors.counting()

                                )
                        );




        return data.entrySet()
                .stream()

                .map(e ->

                        TaskTrendResponse.builder()

                                .week(e.getKey())

                                .count(e.getValue())

                                .build()

                )

                .toList();


    }







    public List<MemberSubmissionResponse> memberSubmission(){



        Map<String,List<WeeklyReport>> grouped =

                reportRepository.findAll()

                        .stream()

                        .collect(

                                Collectors.groupingBy(

                                        r -> r.getUser()
                                                .getFullName()

                                )

                        );






        return grouped.entrySet()

                .stream()

                .map(e -> {



                    long submitted =
                            e.getValue()
                                    .stream()

                                    .filter(
                                            r ->
                                                    r.getStatus()
                                                            ==
                                                            ReportStatus.SUBMITTED
                                    )

                                    .count();





                    long pending =
                            e.getValue()
                                    .stream()

                                    .filter(
                                            r ->
                                                    r.getStatus()
                                                            ==
                                                            ReportStatus.DRAFT
                                    )

                                    .count();






                    return MemberSubmissionResponse.builder()

                            .memberName(e.getKey())

                            .submitted(submitted)

                            .pending(pending)

                            .build();


                })

                .toList();


    }








    public List<ProjectWorkloadResponse> projectWorkload(){



        return reportRepository.findAll()

                .stream()

                .collect(

                        Collectors.groupingBy(

                                r ->
                                        r.getProject()
                                                .getName(),

                                Collectors.counting()

                        )

                )

                .entrySet()

                .stream()

                .map(e ->


                        ProjectWorkloadResponse.builder()

                                .projectName(e.getKey())

                                .reports(e.getValue())

                                .build()


                )

                .toList();



    }









    public List<ActivityFeedResponse> activity(){



        return reportRepository

                .findTop10ByOrderByCreatedAtDesc()

                .stream()

                .map(report ->


                        ActivityFeedResponse.builder()

                                .message(

                                        report.getUser()
                                                .getFullName()

                                                +" submitted report for "

                                                +report.getProject()
                                                .getName()

                                )

                                .date(

                                        report.getCreatedAt()
                                                .toString()

                                )

                                .build()


                )

                .toList();



    }



}