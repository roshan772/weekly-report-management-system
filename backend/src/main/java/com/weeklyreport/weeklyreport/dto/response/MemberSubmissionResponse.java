package com.weeklyreport.weeklyreport.dto.response;

import lombok.Builder;
import lombok.Data;


@Data
@Builder
public class MemberSubmissionResponse {


    private String memberName;


    private Long submitted;


    private Long pending;


}