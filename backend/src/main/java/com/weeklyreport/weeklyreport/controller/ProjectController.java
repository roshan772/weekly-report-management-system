package com.weeklyreport.weeklyreport.controller;

import com.weeklyreport.weeklyreport.dto.request.AssignMemberRequest;
import com.weeklyreport.weeklyreport.entity.Project;
import com.weeklyreport.weeklyreport.entity.ProjectMember;
import com.weeklyreport.weeklyreport.service.ProjectService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {

    private final ProjectService service;



    @PostMapping
    public ResponseEntity<Project> create(
            @RequestBody Project project
    ){

        return ResponseEntity.ok(
                service.create(project)
        );

    }



    @GetMapping
    public ResponseEntity<?> getAll(){

        return ResponseEntity.ok(
                service.getAll()
        );

    }



    @GetMapping("/{id}")
    public ResponseEntity<Project> get(
            @PathVariable Long id
    ){

        return ResponseEntity.ok(
                service.getById(id)
        );

    }



    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(
            @PathVariable Long id
    ){

        service.delete(id);

        return ResponseEntity.ok(
                "Project deleted"
        );

    }
    // ==========================
    // ASSIGN MEMBER TO PROJECT
    // ==========================


    @PostMapping("/members")
    public ResponseEntity<ProjectMember> assignMember(

            @RequestBody AssignMemberRequest request

    ){


        return ResponseEntity.ok(

                service.assignMember(request)

        );


    }







    // ==========================
    // GET PROJECT MEMBERS
    // ==========================


    @GetMapping("/{id}/members")
    public ResponseEntity<List<ProjectMember>> getMembers(

            @PathVariable Long id

    ){


        return ResponseEntity.ok(

                service.getMembers(id)

        );


    }







    // ==========================
    // USER ASSIGNED PROJECTS
    // ==========================


    @GetMapping("/my")
    public ResponseEntity<?> myProjects(

            Authentication authentication

    ){


        String email =
                authentication.getName();



        return ResponseEntity.ok(

                service.getUserProjectsByEmail(email)

        );


    }

}
