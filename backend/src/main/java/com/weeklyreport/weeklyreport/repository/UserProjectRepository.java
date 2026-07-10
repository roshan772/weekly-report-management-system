package com.weeklyreport.weeklyreport.repository;

import com.weeklyreport.weeklyreport.entity.Project;
import com.weeklyreport.weeklyreport.entity.User;
import com.weeklyreport.weeklyreport.entity.UserProject;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserProjectRepository extends JpaRepository<UserProject,Long> {
    List<UserProject> findByUser(User user);
    boolean existsByUserAndProject(User user, Project project);
}
