package com.weeklyreport.weeklyreport.controller;

import com.weeklyreport.weeklyreport.entity.Notification;

import com.weeklyreport.weeklyreport.entity.User;

import com.weeklyreport.weeklyreport.repository.UserRepository;

import com.weeklyreport.weeklyreport.service.NotificationService;


import lombok.RequiredArgsConstructor;


import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;


import java.util.List;



@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {



    private final NotificationService service;


    private final UserRepository userRepository;







    @GetMapping
    public ResponseEntity<List<Notification>> getAll(

            Authentication authentication

    ){


        User user =

                userRepository
                        .findByEmail(
                                authentication.getName()
                        )
                        .orElseThrow();



        return ResponseEntity.ok(

                service.getUserNotifications(
                        user.getId()
                )

        );


    }








    @GetMapping("/unread-count")
    public ResponseEntity<Long> unreadCount(

            Authentication authentication

    ){


        User user =

                userRepository
                        .findByEmail(
                                authentication.getName()
                        )
                        .orElseThrow();




        return ResponseEntity.ok(

                service.getUnreadCount(
                        user.getId()
                )

        );


    }







    @PatchMapping("/{id}/read")
    public ResponseEntity<?> read(

            @PathVariable Long id

    ){


        service.markAsRead(id);



        return ResponseEntity.ok(
                "Notification read"
        );


    }


}