package com.weeklyreport.weeklyreport.repository;

import com.weeklyreport.weeklyreport.entity.ProjectMember;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProjectMemberRepository extends JpaRepository<ProjectMember,Long> {



    List<ProjectMember> findByProjectId(Long projectId);



    List<ProjectMember> findByUserId(Long userId);



    boolean existsByProjectIdAndUserId(
            Long projectId,
            Long userId
    );


}