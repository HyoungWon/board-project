package com.example.board.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PostUpdateRequest {

    @NotBlank(message="제목을 입력하세요.")
    @Size(max=100)
    private String title;

    @NotBlank(message="내용을 입력하세요.")
    private String content;

    // 체크박스용
    private boolean removeImage;

}
