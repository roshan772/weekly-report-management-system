package com.weeklyreport.weeklyreport.controller;

import com.weeklyreport.weeklyreport.repository.UserRepository;
import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {


    private final UserRepository userRepository;



    @GetMapping
    public List<UserResponse> getUsers(){

        return userRepository.findAll()
                .stream()
                .map(user -> new UserResponse(
                        user.getId(),
                        user.getFullName(),
                        user.getEmail()
                ))
                .toList();

    }



    public record UserResponse(
            Long id,
            String fullName,
            String email
    ) {}

}
