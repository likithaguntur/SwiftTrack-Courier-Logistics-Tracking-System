package com.courier.courier_tracking.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.courier.courier_tracking.entity.Admin;
import com.courier.courier_tracking.repository.AdminRepository;

@Configuration
public class AdminDataInitializer {

    @Bean
    public CommandLineRunner createAdmin(
            AdminRepository adminRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            if (!adminRepository.existsByUsername("admin")) {

                Admin admin = new Admin();

                admin.setUsername("admin");

                // Store encrypted password
                admin.setPassword(
                    passwordEncoder.encode("ChangeThis@123")
                );

                admin.setRole("ADMIN");
                admin.setEnabled(true);

                adminRepository.save(admin);

                System.out.println("Default Admin account created!");
            }
        };
    }
}