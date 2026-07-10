package com.weeklyreport.weeklyreport.scheduler;


import com.weeklyreport.weeklyreport.entity.User;

import com.weeklyreport.weeklyreport.entity.enums.RoleName;

import com.weeklyreport.weeklyreport.repository.UserRepository;

import com.weeklyreport.weeklyreport.service.NotificationService;


import lombok.RequiredArgsConstructor;


import org.springframework.scheduling.annotation.Scheduled;

import org.springframework.stereotype.Component;



import java.util.List;



@Component
@RequiredArgsConstructor
public class ReminderScheduler {



    private final UserRepository userRepository;


    private final NotificationService notificationService;







    // Every Friday 4 PM

    @Scheduled(
            cron = "0 0 16 ? * FRI"
    )
    public void weeklyReportReminder(){



        List<User> users =

                userRepository.findAll();





        for(User user: users){



            if(user.getRole()
                    .getName()
                    .equals(RoleName.ROLE_TEAM_MEMBER)){



                notificationService
                        .createNotification(

                                user.getId(),

                                "Weekly Report Reminder",

                                "Please submit your weekly report before deadline",

                                "REMINDER"

                        );


            }


        }



    }


}