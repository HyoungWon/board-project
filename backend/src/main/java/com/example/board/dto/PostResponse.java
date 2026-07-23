package com.example.board.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class PostResponse {

    private Long id;

    private String title;

    private String content;

    private String imageUrl;

    private Long userId;

    private String nickname;

    private Integer viewCount;

    private LocalDateTime createdAt;
}
