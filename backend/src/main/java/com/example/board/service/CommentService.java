package com.example.board.service;

import com.example.board.dto.CommentCreateRequest;
import com.example.board.dto.CommentResponse;
import com.example.board.dto.CommentUpdateRequest;
import com.example.board.entity.Comment;
import com.example.board.entity.Post;
import com.example.board.entity.User;
import com.example.board.repository.CommentRepository;
import com.example.board.repository.PostRepository;
import com.example.board.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CommentService {

    private final CommentRepository commentRepository;
    private final PostRepository postRepository;
    private final UserRepository userRepository;

    /**
     * 댓글 작성
     */
    public CommentResponse createComment(
            Long postId,
            CommentCreateRequest request,
            Long userId
    ) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("사용자를 찾을 수 없습니다."));
        Post post = findPost(postId);

        Comment comment = new Comment();
        comment.setUser(user);
        comment.setContent(request.getContent());
        comment.setCreatedAt(LocalDateTime.now());
        comment.setPost(post);

        Comment savedComment = commentRepository.save(comment);

        return toResponse(savedComment);
    }

    /**
     * 댓글 목록 조회
     */
    public List<CommentResponse> getComments(Long postId) {

        return commentRepository
                .findByPostIdOrderByIdAsc(postId)
                .stream()
                .map(this::toResponse)
                .toList();

    }

    /**
     * 댓글 수정
     */
    public CommentResponse updateComment(
            Long commentId,
            CommentUpdateRequest request,
            Long userId
    ) {

        Comment comment = commentRepository.findById(commentId)
                .orElseThrow(() -> new IllegalArgumentException("댓글이 없습니다."));

        if (!comment.getUser().getId().equals(userId)) {
            throw new AccessDeniedException("수정 권한이 없습니다.");
        }

        comment.setContent(request.getContent());

        Comment saved = commentRepository.save(comment);

        return toResponse(saved);

    }

    /**
     * 댓글 삭제
     */
    public void deleteComment(Long commentId, Long userId) {

        Comment comment =
                commentRepository.findById(commentId)
                        .orElseThrow(() ->
                                new IllegalArgumentException("댓글이 없습니다."));

        if (!comment.getUser().getId().equals(userId)) {
            throw new AccessDeniedException("삭제 권한이 없습니다.");
        }


        commentRepository.delete(comment);

    }

    /**
     * 게시글 조회
     */
    private Post findPost(Long postId) {

        return postRepository.findById(postId)
                .orElseThrow(() -> new IllegalArgumentException("게시글이 없습니다."));

    }
    /**
     * Entity -> DTO 변환
     */
    private CommentResponse toResponse(Comment comment) {

        return CommentResponse.builder()
                .id(comment.getId())
                .content(comment.getContent())
                .userId(comment.getUser().getId())
                .nickname(comment.getUser().getNickname())
                .createdAt(comment.getCreatedAt())
                .build();
    }

}