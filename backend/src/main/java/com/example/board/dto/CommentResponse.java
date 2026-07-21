package com.example.board.dto;

import com.example.board.entity.Comment;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Builder
public class CommentResponse {

    private Long id;

    private Long userId;

    private String nickname;

    private String content;

    private LocalDateTime createdAt;

}
