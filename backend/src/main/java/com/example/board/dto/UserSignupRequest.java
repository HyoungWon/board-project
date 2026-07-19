package com.example.board.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserSignupRequest {

    private String loginId;

    private String password;

    private String nickname;
}
