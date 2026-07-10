package com.weeklyreport.weeklyreport.config;


import com.weeklyreport.weeklyreport.entity.Role;
import com.weeklyreport.weeklyreport.entity.enums.RoleName;
import com.weeklyreport.weeklyreport.repository.RoleRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;



@Configuration
@RequiredArgsConstructor
public class DataInitializer {


    private final RoleRepository roleRepository;




    @Bean
    CommandLineRunner initRoles(){


        return args -> {


            createRole(RoleName.ROLE_ADMIN);

            createRole(RoleName.ROLE_MANAGER);

            createRole(RoleName.ROLE_TEAM_MEMBER);


        };


    }





    private void createRole(RoleName roleName){


        if(!roleRepository.existsByName(roleName)){


            roleRepository.save(

                    Role.builder()

                            .name(roleName)

                            .build()

            );


        }


    }


}