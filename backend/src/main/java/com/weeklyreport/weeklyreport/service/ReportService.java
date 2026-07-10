package com.weeklyreport.weeklyreport.service;


import com.weeklyreport.weeklyreport.dto.request.ReportRequest;
import com.weeklyreport.weeklyreport.entity.Project;
import com.weeklyreport.weeklyreport.entity.User;
import com.weeklyreport.weeklyreport.entity.WeeklyReport;
import com.weeklyreport.weeklyreport.entity.enums.ReportStatus;
import com.weeklyreport.weeklyreport.exception.BadRequestException;
import com.weeklyreport.weeklyreport.exception.ResourceNotFoundException;
import com.weeklyreport.weeklyreport.repository.ProjectRepository;
import com.weeklyreport.weeklyreport.repository.UserRepository;
import com.weeklyreport.weeklyreport.repository.WeeklyReportRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;



@Service
@RequiredArgsConstructor
public class ReportService {


    private final WeeklyReportRepository reportRepository;

    private final UserRepository userRepository;

    private final ProjectRepository projectRepository;

    private final NotificationService notificationService;





    // CREATE REPORT

    public WeeklyReport createReport(
            ReportRequest request,
            Long userId
    ){


        validateDateRange(
                request
        );



        User user =
                userRepository.findById(userId)

                        .orElseThrow(
                                () -> new ResourceNotFoundException(
                                        "User not found"
                                )
                        );




        Project project =
                projectRepository.findById(
                                request.getProjectId()
                        )

                        .orElseThrow(
                                () -> new ResourceNotFoundException(
                                        "Project not found"
                                )
                        );





        WeeklyReport report =
                WeeklyReport.builder()

                        .user(user)

                        .project(project)

                        .weekStartDate(
                                request.getWeekStartDate()
                        )

                        .weekEndDate(
                                request.getWeekEndDate()
                        )

                        .tasksCompleted(
                                request.getTasksCompleted()
                        )

                        .tasksPlanned(
                                request.getTasksPlanned()
                        )

                        .blockers(
                                request.getBlockers()
                        )

                        .hoursWorked(
                                request.getHoursWorked()
                        )

                        .notesLinks(
                                request.getNotesLinks()
                        )

                        .status(
                                ReportStatus.DRAFT
                        )

                        .build();



        return reportRepository.save(report);

    }








    // UPDATE REPORT

    public WeeklyReport updateReport(
            Long reportId,
            ReportRequest request,
            Long userId
    ){


        validateDateRange(request);



        WeeklyReport report =
                reportRepository.findById(reportId)

                        .orElseThrow(
                                () -> new ResourceNotFoundException(
                                        "Report not found"
                                )
                        );




        if(!report.getUser()
                .getId()
                .equals(userId)){


            throw new BadRequestException(
                    "You cannot update another user's report"
            );

        }





        if(report.getStatus()
                != ReportStatus.DRAFT){


            throw new BadRequestException(
                    "Only draft reports can be edited"
            );

        }




        Project project =
                projectRepository.findById(
                                request.getProjectId()
                        )

                        .orElseThrow(
                                () -> new ResourceNotFoundException(
                                        "Project not found"
                                )
                        );



        report.setProject(project);

        report.setWeekStartDate(
                request.getWeekStartDate()
        );

        report.setWeekEndDate(
                request.getWeekEndDate()
        );


        report.setTasksCompleted(
                request.getTasksCompleted()
        );


        report.setTasksPlanned(
                request.getTasksPlanned()
        );


        report.setBlockers(
                request.getBlockers()
        );


        report.setHoursWorked(
                request.getHoursWorked()
        );


        report.setNotesLinks(
                request.getNotesLinks()
        );



        return reportRepository.save(report);


    }









    // GET MY REPORTS


    public List<WeeklyReport> getMyReports(
            Long userId
    ){


        User user =
                userRepository.findById(userId)

                        .orElseThrow(
                                () -> new ResourceNotFoundException(
                                        "User not found"
                                )
                        );



        return reportRepository
                .findByUserOrderByWeekStartDateDesc(user);


    }









    // SUBMIT REPORT


    public WeeklyReport submitReport(
            Long reportId,
            Long userId
    ){


        WeeklyReport report =
                reportRepository.findById(reportId)

                        .orElseThrow(
                                () -> new ResourceNotFoundException(
                                        "Report not found"
                                )
                        );



        if(!report.getUser()
                .getId()
                .equals(userId)){


            throw new BadRequestException(
                    "You cannot submit another user's report"
            );

        }



        report.setStatus(
                ReportStatus.SUBMITTED
        );


        report.setSubmittedAt(
                LocalDateTime.now()
        );



        return reportRepository.save(report);


    }









    // DELETE REPORT


    public void deleteReport(
            Long id,
            Long userId
    ){


        WeeklyReport report =
                reportRepository.findById(id)

                        .orElseThrow(
                                () -> new ResourceNotFoundException(
                                        "Report not found"
                                )
                        );



        if(!report.getUser()
                .getId()
                .equals(userId)){


            throw new BadRequestException(
                    "You cannot delete another user's report"
            );

        }



        if(report.getStatus()
                != ReportStatus.DRAFT){


            throw new BadRequestException(
                    "Only draft reports can be deleted"
            );

        }



        reportRepository.delete(report);

    }









    // MANAGER FUNCTIONS


    public List<WeeklyReport> getPendingReports(){

        return reportRepository.findByStatus(
                ReportStatus.SUBMITTED
        );

    }




    public List<WeeklyReport> getAllReports(){

        return reportRepository.findAll();

    }






    public WeeklyReport approveReport(Long id){


        WeeklyReport report =
                reportRepository.findById(id)

                        .orElseThrow(
                                () -> new ResourceNotFoundException(
                                        "Report not found"
                                )
                        );



        report.setStatus(
                ReportStatus.APPROVED
        );



        WeeklyReport saved =
                reportRepository.save(report);



        notificationService.createNotification(

                report.getUser().getId(),

                "Report Approved",

                "Your weekly report has been approved",

                "REPORT_APPROVED"

        );



        return saved;

    }






    public WeeklyReport rejectReport(Long id){


        WeeklyReport report =
                reportRepository.findById(id)

                        .orElseThrow(
                                () -> new ResourceNotFoundException(
                                        "Report not found"
                                )
                        );



        report.setStatus(
                ReportStatus.REJECTED
        );



        WeeklyReport saved =
                reportRepository.save(report);



        notificationService.createNotification(

                report.getUser().getId(),

                "Report Rejected",

                "Your weekly report has been rejected",

                "REPORT_REJECTED"

        );



        return saved;

    }








    private void validateDateRange(
            ReportRequest request
    ){


        if(request.getWeekEndDate()
                .isBefore(
                        request.getWeekStartDate()
                )){


            throw new BadRequestException(
                    "Week end date cannot be before start date"
            );

        }


    }
    public List<WeeklyReport> filterReports(

            Long userId,

            Long projectId,

            LocalDate startDate,

            LocalDate endDate

    ){


        return reportRepository.searchReports(

                userId,

                projectId,

                startDate,

                endDate

        );


    }


}