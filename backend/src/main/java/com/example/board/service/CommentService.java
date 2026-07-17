package com.example.board.service;

import com.example.board.dto.CommentCreateRequest;
import com.example.board.dto.CommentResponse;
import com.example.board.dto.CommentUpdateRequest;
import com.example.board.entity.Comment;
import com.example.board.entity.Post;
import com.example.board.repository.CommentRepository;
import com.example.board.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CommentService {

    private final CommentRepository commentRepository;
    private final PostRepository postRepository;

    /**
     * 댓글 작성
     */
    public CommentResponse createComment(
            Long postId,
            CommentCreateRequest request
    ) {

        Post post = findPost(postId);

        Comment comment = new Comment();
        comment.setAuthor(request.getAuthor());
        comment.setContent(request.getContent());
        comment.setCreatedAt(LocalDateTime.now());
        comment.setPost(post);

        Comment savedComment = commentRepository.save(comment);

        return CommentResponse.from(savedComment);
    }

    /**
     * 댓글 목록 조회
     */
    public List<CommentResponse> getComments(Long postId) {

        return commentRepository
                .findByPostIdOrderByIdAsc(postId)
                .stream()
                .map(CommentResponse::from)
                .toList();

    }

    /**
     * 댓글 수정
     */
    public CommentResponse updateComment(
            Long commentId,
            CommentUpdateRequest request
    ) {

        Comment comment = commentRepository.findById(commentId)
                .orElseThrow(() -> new RuntimeException("Comment not found"));

        comment.setAuthor(request.getAuthor());
        comment.setContent(request.getContent());

        Comment saved = commentRepository.save(comment);

        return CommentResponse.from(saved);

    }

    /**
     * 댓글 삭제
     */
    public void deleteComment(Long commentId) {

        commentRepository.deleteById(commentId);

    }

    /**
     * 게시글 조회
     */
    private Post findPost(Long postId) {

        return postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("게시글이 없습니다."));

    }
}