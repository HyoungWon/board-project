package com.example.board.service;

import com.example.board.dto.LoginRequest;
import com.example.board.dto.LoginResponse;
import com.example.board.dto.UserResponse;
import com.example.board.dto.UserSignupRequest;
import com.example.board.entity.User;
import com.example.board.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    //회원가입
    public UserResponse signup(UserSignupRequest request) {
        if (userRepository.existsByLoginId(request.getLoginId())) {
            throw new RuntimeException("이미 사용중인 아이디입니다.");
        }

        User user = User.builder()
                .loginId(request.getLoginId())
                .password(request.getPassword())
                .nickname(request.getNickname())
                .build();

        User savedUser = userRepository.save(user);

        return UserResponse.from(savedUser);

    }

    //ID중복체크
    public boolean checkLoginId(String loginId) {

        return !userRepository.existsByLoginId(loginId);

    }

    //로그인
    public LoginResponse login(LoginRequest request) {

        User user = userRepository.findByLoginId(request.getLoginId())
                .orElseThrow(() -> new RuntimeException("아이디가 존재하지 않습니다."));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("비밀번호가 일치하지 않습니다.");
        }

        return LoginResponse.builder()
                .id(user.getId())
                .loginId(user.getLoginId())
                .nickname(user.getNickname())
                .build();

    }

}
