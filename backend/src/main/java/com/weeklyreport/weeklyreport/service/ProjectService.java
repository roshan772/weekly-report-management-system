package com.weeklyreport.weeklyreport.service;


import com.weeklyreport.weeklyreport.dto.request.AssignMemberRequest;
import com.weeklyreport.weeklyreport.entity.Project;
import com.weeklyreport.weeklyreport.entity.ProjectMember;
import com.weeklyreport.weeklyreport.entity.User;
import com.weeklyreport.weeklyreport.repository.ProjectMemberRepository;
import com.weeklyreport.weeklyreport.repository.ProjectRepository;
import com.weeklyreport.weeklyreport.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;



@Service
@RequiredArgsConstructor
public class ProjectService {


    private final ProjectRepository repository;


    private final ProjectMemberRepository projectMemberRepository;


    private final UserRepository userRepository;





    // CREATE PROJECT

    public Project create(Project project){

        return repository.save(project);

    }






    // GET ALL PROJECTS

    public List<Project> getAll(){

        return repository.findAll();

    }






    // GET PROJECT BY ID

    public Project getById(Long id){

        return repository.findById(id)
                .orElseThrow();

    }







    // DELETE PROJECT

    public void delete(Long id){

        repository.deleteById(id);

    }








    // ASSIGN MEMBER TO PROJECT

    public ProjectMember assignMember(
            AssignMemberRequest request
    ){



        Project project =

                repository.findById(
                                request.getProjectId()
                        )

                        .orElseThrow();





        User user =

                userRepository.findById(
                                request.getUserId()
                        )

                        .orElseThrow();







        if(projectMemberRepository
                .existsByProjectIdAndUserId(
                        request.getProjectId(),
                        request.getUserId()
                )){


            throw new RuntimeException(
                    "User already assigned"
            );


        }







        ProjectMember member =

                ProjectMember.builder()

                        .project(project)

                        .user(user)

                        .role(
                                request.getRole()
                        )

                        .build();







        return projectMemberRepository.save(member);



    }








    // GET PROJECT MEMBERS

    public List<ProjectMember> getMembers(
            Long projectId
    ){


        return projectMemberRepository
                .findByProjectId(projectId);


    }








    // GET USER PROJECTS

    public List<ProjectMember> getUserProjects(
            Long userId
    ){


        return projectMemberRepository
                .findByUserId(userId);


    }

    public List<ProjectMember> getUserProjectsByEmail(
            String email
    ){

        User user = userRepository
                .findByEmail(email)
                .orElseThrow();


        return projectMemberRepository
                .findByUserId(user.getId());

    }

}