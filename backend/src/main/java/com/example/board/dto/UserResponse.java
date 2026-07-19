package com.example.board.dto;

import com.example.board.entity.User;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class UserResponse {

    private Long id;

    private String loginId;

    private String nickname;

    public static UserResponse from(User user) {

        return UserResponse
                .builder()
                .id(user.getId())
                .loginId(user.getLoginId())
                .nickname(user.getNickname())
                .build();
    }
}
