package com.example.board.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class LoginResponse {

    private Long id;

    private String loginId;

    private String nickname;

    private String token;

    private String refreshToken;
}
