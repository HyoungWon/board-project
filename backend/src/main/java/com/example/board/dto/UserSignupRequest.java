package com.example.board.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserSignupRequest {

    @NotBlank(message="아이디를 입력하세요.")
    @Size(min=1,max=20)
    private String loginId;

    @NotBlank(message="비밀번호를 입력하세요.")
    @Size(min=1,max=20)
    private String password;

    @NotBlank(message="닉네임을 입력하세요.")
    @Size(max=20)
    private String nickname;
}
