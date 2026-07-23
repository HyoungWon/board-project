package com.example.board.service;

import com.example.board.dto.*;
import com.example.board.entity.RefreshToken;
import com.example.board.entity.User;
import com.example.board.repository.RefreshTokenRepository;
import com.example.board.repository.UserRepository;
import com.example.board.security.JwtProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtProvider jwtProvider;
    private final RefreshTokenRepository refreshTokenRepository;

    //회원가입
    public UserResponse signup(UserSignupRequest request) {
        if (userRepository.existsByLoginId(request.getLoginId())) {
            throw new IllegalArgumentException("이미 사용중인 아이디입니다.");
        }

        User user = User.builder()
                .loginId(request.getLoginId())
                .password(passwordEncoder.encode(request.getPassword()))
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
                .orElseThrow(() -> new IllegalArgumentException("아이디가 존재하지 않습니다."));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new IllegalArgumentException("비밀번호가 일치하지 않습니다.");
        }

        String accessToken =
                jwtProvider.createToken(
                        user.getId(),
                        user.getLoginId(),
                        user.getNickname()
                );

        String refreshToken =
                jwtProvider.createRefreshToken();

        RefreshToken entity =
                refreshTokenRepository
                        .findByUser(user)
                        .orElse(
                                RefreshToken.builder()
                                        .user(user)
                                        .build()
                        );

        entity.setToken(refreshToken);

        refreshTokenRepository.save(entity);

        return LoginResponse.builder()
                .id(user.getId())
                .loginId(user.getLoginId())
                .nickname(user.getNickname())
                .token(accessToken)
                .refreshToken(refreshToken)
                .build();

    }

    public LoginResponse refresh(
            RefreshTokenRequest request
    ) {

        RefreshToken refreshToken = refreshTokenRepository
                .findByToken(request.getRefreshToken())
                .orElseThrow(() ->
                        new RuntimeException("RefreshToken이 존재하지 않습니다."));

        if (!jwtProvider.validateToken(refreshToken.getToken())) {
            throw new RuntimeException("RefreshToken이 만료되었습니다.");
        }

        User user = refreshToken.getUser();

        String accessToken =
                jwtProvider.createToken(
                        user.getId(),
                        user.getLoginId(),
                        user.getNickname()
                );

        return LoginResponse.builder()
                .id(user.getId())
                .loginId(user.getLoginId())
                .nickname(user.getNickname())
                .token(accessToken)
                .build();

    }

    //로그아웃
    public void logout(LogoutRequest request) {

        refreshTokenRepository
                .findByToken(request.getRefreshToken())
                .ifPresent(refreshTokenRepository::delete);

    }

}
