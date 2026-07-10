package com.weeklyreport.weeklyreport;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@EnableScheduling
@SpringBootApplication
public class WeeklyreportApplication {

	public static void main(String[] args) {
		SpringApplication.run(WeeklyreportApplication.class, args);
	}

}
