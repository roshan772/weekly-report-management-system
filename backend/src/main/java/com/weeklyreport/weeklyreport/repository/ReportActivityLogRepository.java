package com.weeklyreport.weeklyreport.repository;

import com.weeklyreport.weeklyreport.entity.ReportActivityLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReportActivityLogRepository extends JpaRepository<ReportActivityLog, Long> {
    List<ReportActivityLog> findTop10ByOrderByCreatedAtDesc();
}
