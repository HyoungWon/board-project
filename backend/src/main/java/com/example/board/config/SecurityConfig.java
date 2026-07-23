package com.example.board.config;

import com.example.board.security.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http)
            throws Exception {

        http

                .csrf(csrf -> csrf.disable())

                .cors(Customizer.withDefaults())

                // JWT는 세션을 사용하지 않는다.
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )

                .authorizeHttpRequests(auth -> auth

                        // 회원가입, 로그인
                        .requestMatchers(
                                "/users/signup",
                                "/users/login",
                                "/users/check-login-id",
                                "/users/refresh"
                        ).permitAll()

                        // 게시글 조회
                        .requestMatchers(
                                HttpMethod.GET,
                                "/posts/**"
                        ).permitAll()

                        // 댓글 조회
                        .requestMatchers(
                                HttpMethod.GET,
                                "/posts/*/comments"
                        ).permitAll()

                        // 업로드
                        .requestMatchers(
                                HttpMethod.GET,
                                "/upload/**"
                        ).permitAll()

                        // 나머지는 로그인 필요
                        .anyRequest().authenticated()

                )

                // JWT 필터 등록
                .addFilterBefore(
                        jwtAuthenticationFilter,
                        UsernamePasswordAuthenticationFilter.class
                );

        return http.build();
    }

}