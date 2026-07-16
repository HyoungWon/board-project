package com.example.board.controller;

import com.example.board.dto.CommentCreateRequest;
import com.example.board.entity.Comment;
import com.example.board.service.CommentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/posts/{postId}/comments")
public class CommentController {
    private final CommentService commentService;

    @PostMapping
    public Comment createComment(@PathVariable Long postId, @RequestBody CommentCreateRequest request) {

        return commentService.createComment(postId, request);
    }
}
