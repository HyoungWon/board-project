package com.example.board.controller;

import com.example.board.dto.CommentCreateRequest;
import com.example.board.dto.CommentResponse;
import com.example.board.dto.CommentUpdateRequest;
import com.example.board.entity.Comment;
import com.example.board.security.CustomUserDetails;
import com.example.board.service.CommentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/posts/{postId}/comments")
public class CommentController {
    private final CommentService commentService;

    //댓글작성
    @PostMapping
    public CommentResponse createComment(
            @PathVariable Long postId,
            @Valid @RequestBody CommentCreateRequest request,
            Authentication authentication
    ) {
        CustomUserDetails loginUser = (CustomUserDetails) authentication.getPrincipal();

        return commentService.createComment(postId, request,loginUser.getUserId());
    }

    //댓글 조회
    @GetMapping
    public List<CommentResponse> getComments(
            @PathVariable Long postId
    ) {
        return commentService.getComments(postId);
    }

    //댓글 수정
    @PutMapping("/{commentId}")
    public CommentResponse updateComment(
            @PathVariable Long commentId,
            @Valid @RequestBody CommentUpdateRequest request,
            Authentication authentication
    ) {
        CustomUserDetails loginUser =
                (CustomUserDetails) authentication.getPrincipal();

        return commentService.updateComment(commentId, request, loginUser.getUserId());

    }

    //댓글 삭제
    @DeleteMapping("/{commentId}")
    public void deleteComment(
            @PathVariable Long commentId,
            Authentication authentication
    ) {

        CustomUserDetails loginUser =
                (CustomUserDetails) authentication.getPrincipal();

        commentService.deleteComment(commentId, loginUser.getUserId());

    }


}
