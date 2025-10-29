package com.spring.security.config;

import com.spring.security.entity.User;
import com.spring.security.entity.UserRole;
import com.spring.security.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

import java.util.stream.IntStream;

@Configuration
@Profile("dev")
@RequiredArgsConstructor
public class SeedConfig {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Bean
    ApplicationRunner seedRunner() {
        return args -> seed(); // 부트 기동 후 1회 실행
    }

    @Transactional
    void seed() {
        if (userRepository.count() >= 10) return;

        // admin 계정 먼저 추가
        String adminEmail = "admin@adapterz.kr";
        String adminPw = passwordEncoder.encode("admin");
        User admin = new User(adminEmail, adminPw, "admin", UserRole.ADMIN);
        userRepository.save(admin);

        // tester1 ~ tester9 계정 더미데이터 추가
        IntStream.rangeClosed(1, 9).forEach(i -> {
            String rawPassword = "123aS!" + i;
            String encodedPassword = passwordEncoder.encode(rawPassword);
            User user = new User("tester"+i+"@adapterz.kr", encodedPassword, "tester"+i, UserRole.USER);
            userRepository.save(user);
        });
    }
}
