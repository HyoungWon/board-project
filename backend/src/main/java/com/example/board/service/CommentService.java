package com.example.board.service;

import com.example.board.dto.CommentCreateRequest;
import com.example.board.entity.Comment;
import com.example.board.entity.Post;
import com.example.board.repository.CommentRepository;
import com.example.board.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class CommentService {

    private final CommentRepository commentRepository;
    private final PostRepository postRepository;

    public Comment createComment(Long postId,
                                 CommentCreateRequest request) {

        Post post = postRepository.findById(postId)
                .orElseThrow(() ->
                        new RuntimeException("게시글이 없습니다."));

        Comment comment = Comment.builder()
                .author(request.getAuthor())
                .content(request.getContent())
                .createdAt(LocalDateTime.now())
                .post(post)
                .build();

        return commentRepository.save(comment);
    }
}
