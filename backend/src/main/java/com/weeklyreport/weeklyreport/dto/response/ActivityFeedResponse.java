package com.weeklyreport.weeklyreport.dto.response;


import lombok.Builder;
import lombok.Data;


@Data
@Builder
public class ActivityFeedResponse {


    private String message;


    private String date;


}