package com.weeklyreport.weeklyreport.service;


import com.weeklyreport.weeklyreport.dto.request.LoginRequest;
import com.weeklyreport.weeklyreport.dto.request.RegisterRequest;
import com.weeklyreport.weeklyreport.dto.response.AuthResponse;
import com.weeklyreport.weeklyreport.entity.Role;
import com.weeklyreport.weeklyreport.entity.User;
import com.weeklyreport.weeklyreport.entity.enums.RoleName;
import com.weeklyreport.weeklyreport.exception.BadRequestException;
import com.weeklyreport.weeklyreport.repository.RoleRepository;
import com.weeklyreport.weeklyreport.repository.UserRepository;
import com.weeklyreport.weeklyreport.security.JwtService;

import lombok.RequiredArgsConstructor;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;



@Service
@RequiredArgsConstructor
public class AuthService {


    private final UserRepository userRepository;

    private final RoleRepository roleRepository;

    private final PasswordEncoder passwordEncoder;

    private final JwtService jwtService;

    private final AuthenticationManager authenticationManager;




    public AuthResponse register(
            RegisterRequest request
    ){


        if(userRepository.existsByEmail(request.getEmail())){

            throw new BadRequestException(
                    "Email already exists"
            );

        }




        Role role =
                roleRepository.findByName(
                                RoleName.ROLE_TEAM_MEMBER
                        )
                        .orElseThrow(
                                () -> new BadRequestException(
                                        "Default role not found"
                                )
                        );





        User user =
                User.builder()

                        .fullName(
                                request.getFullName()
                        )

                        .email(
                                request.getEmail()
                        )

                        .password(
                                passwordEncoder.encode(
                                        request.getPassword()
                                )
                        )

                        .role(role)

                        .build();




        userRepository.save(user);





        String token =
                jwtService.generateToken(user);





        return AuthResponse.builder()

                .token(token)

                .userId(user.getId())

                .fullName(user.getFullName())

                .email(user.getEmail())

                .role(
                        user.getRole()
                                .getName()
                                .name()
                )

                .build();

    }







    public AuthResponse login(
            LoginRequest request
    ){


        authenticationManager.authenticate(

                new UsernamePasswordAuthenticationToken(

                        request.getEmail(),

                        request.getPassword()

                )

        );





        User user =
                userRepository
                        .findByEmail(request.getEmail())
                        .orElseThrow();






        String token =
                jwtService.generateToken(user);





        return AuthResponse.builder()

                .token(token)

                .userId(user.getId())

                .fullName(user.getFullName())

                .email(user.getEmail())

                .role(
                        user.getRole()
                                .getName()
                                .name()
                )

                .build();


    }


}