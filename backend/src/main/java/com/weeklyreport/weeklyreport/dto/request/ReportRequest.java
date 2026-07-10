package com.weeklyreport.weeklyreport.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class ReportRequest {
    @NotNull(message="Project required")
    private Long projectId;



    @NotNull(message="Week start date required")
    private LocalDate weekStartDate;



    @NotNull(message="Week end date required")
    private LocalDate weekEndDate;




    @NotBlank(message="Completed tasks required")
    private String tasksCompleted;




    @NotBlank(message="Planned tasks required")
    private String tasksPlanned;



    private String blockers;


    private BigDecimal hoursWorked;


    private String notesLinks;
}
