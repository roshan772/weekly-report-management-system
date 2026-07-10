package com.weeklyreport.weeklyreport.repository;


import com.weeklyreport.weeklyreport.entity.User;
import com.weeklyreport.weeklyreport.entity.WeeklyReport;
import com.weeklyreport.weeklyreport.entity.enums.ReportStatus;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;


import java.time.LocalDate;
import java.util.List;



public interface WeeklyReportRepository
        extends JpaRepository<WeeklyReport, Long> {



    List<WeeklyReport> findByUserOrderByWeekStartDateDesc(
            User user
    );


    List<WeeklyReport> findTop10ByOrderByCreatedAtDesc();


    List<WeeklyReport> findByUserId(Long userId);



    List<WeeklyReport> findByWeekStartDate(
            LocalDate weekStartDate
    );




    List<WeeklyReport> findByStatusAndWeekStartDate(
            ReportStatus status,
            LocalDate weekStartDate
    );




    Long countByStatusAndWeekStartDate(
            ReportStatus status,
            LocalDate weekStartDate
    );




    List<WeeklyReport> findByStatus(
            ReportStatus status
    );






    // Manager filtering

    @Query("""
            SELECT r FROM WeeklyReport r

            WHERE
            (:userId IS NULL OR r.user.id = :userId)

            AND
            (:projectId IS NULL OR r.project.id = :projectId)

            AND
            (:startDate IS NULL OR r.weekStartDate >= :startDate)

            AND
            (:endDate IS NULL OR r.weekEndDate <= :endDate)

            """)
    List<WeeklyReport> searchReports(


            @Param("userId")
            Long userId,


            @Param("projectId")
            Long projectId,


            @Param("startDate")
            LocalDate startDate,


            @Param("endDate")
            LocalDate endDate

    );

    @Query("""
        SELECT r FROM WeeklyReport r
        ORDER BY r.createdAt DESC
        LIMIT 10
        """)
    List<WeeklyReport> findRecentReports();



}