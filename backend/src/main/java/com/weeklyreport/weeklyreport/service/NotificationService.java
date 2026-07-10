package com.weeklyreport.weeklyreport.service;

import com.weeklyreport.weeklyreport.entity.Notification;
import com.weeklyreport.weeklyreport.entity.User;
import com.weeklyreport.weeklyreport.repository.NotificationRepository;
import com.weeklyreport.weeklyreport.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {



    private final NotificationRepository notificationRepository;


    private final UserRepository userRepository;






    public List<Notification> getUserNotifications(
            Long userId
    ){


        return notificationRepository
                .findByUserIdOrderByCreatedAtDesc(
                        userId
                );


    }







    public long getUnreadCount(
            Long userId
    ){


        return notificationRepository
                .countByUserIdAndReadStatusFalse(
                        userId
                );


    }








    public void markAsRead(
            Long id
    ){


        Notification notification =

                notificationRepository
                        .findById(id)
                        .orElseThrow();



        notification.setReadStatus(true);



        notificationRepository.save(notification);


    }








    public Notification createNotification(

            Long userId,

            String title,

            String message,

            String type

    ){



        User user =

                userRepository
                        .findById(userId)
                        .orElseThrow();




        Notification notification =

                Notification.builder()

                        .user(user)

                        .title(title)

                        .message(message)

                        .type(type)

                        .build();




        return notificationRepository.save(notification);


    }



}
