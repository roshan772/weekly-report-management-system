package com.weeklyreport.weeklyreport.repository;

import com.weeklyreport.weeklyreport.entity.Role;
import com.weeklyreport.weeklyreport.entity.enums.RoleName;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleRepository extends JpaRepository<Role,Long> {
    Optional<Role> findByName(RoleName name);
    boolean existsByName(RoleName name);
}
