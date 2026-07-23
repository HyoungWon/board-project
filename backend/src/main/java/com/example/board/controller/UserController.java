package com.example.board.controller;

import com.example.board.dto.*;
import com.example.board.entity.User;
import com.example.board.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;


@RestController
@RequiredArgsConstructor
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    //회원가입
    @PostMapping("/signup")
    public UserResponse signup(@Valid @RequestBody UserSignupRequest request) {
        return userService.signup(request);
    }

    //ID중복체크
    @GetMapping("/check")
    public boolean checkLoginId(
            @RequestParam String loginId
    ) {

        return userService.checkLoginId(loginId);

    }

    //로그인
    @PostMapping("/login")
    public LoginResponse login(
            @Valid @RequestBody LoginRequest request
    ) {

        return userService.login(request);

    }

    @PostMapping("/refresh")
    public LoginResponse refresh(
            @RequestBody RefreshTokenRequest request
    ) {

        return userService.refresh(request);

    }

    //로그아웃
    @PostMapping("/logout")
    public void logout(
            @RequestBody LogoutRequest request
    ) {

        userService.logout(request);

    }
}
