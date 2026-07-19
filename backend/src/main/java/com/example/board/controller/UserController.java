package com.example.board.controller;

import com.example.board.dto.LoginRequest;
import com.example.board.dto.LoginResponse;
import com.example.board.dto.UserResponse;
import com.example.board.dto.UserSignupRequest;
import com.example.board.entity.User;
import com.example.board.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;


@RestController
@RequiredArgsConstructor
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    //회원가입
    @PostMapping("/signup")
    public UserResponse signup(@RequestBody UserSignupRequest request) {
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
            @RequestBody LoginRequest request
    ) {

        return userService.login(request);

    }
}
