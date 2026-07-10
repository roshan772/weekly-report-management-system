package com.weeklyreport.weeklyreport.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ProjectWorkloadResponse {
    private String projectName;


    private Long reports;
}
