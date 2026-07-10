package com.weeklyreport.weeklyreport.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;



@Entity
@Table(name = "notifications")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Notification {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;


    @Column(nullable = false)
    private String title;


    @Column(columnDefinition = "TEXT")
    private String message;


    private String type;


    private boolean readStatus = false;


    private LocalDateTime createdAt;


    @PrePersist
    public void onCreate() {

        createdAt = LocalDateTime.now();

    }
}
