package com.example.board.service;

import com.example.board.dto.PostCreateRequest;
import com.example.board.dto.PostResponse;
import com.example.board.dto.PostUpdateRequest;
import com.example.board.entity.Post;
import com.example.board.entity.User;
import com.example.board.repository.PostRepository;
import com.example.board.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class PostService {

    private final PostRepository postRepository;
    private final UserRepository userRepository;

    /**
     * CREATE
     */
    public PostResponse createPost(PostCreateRequest request) {

        User user = userRepository.findById(request.getUserId()).orElseThrow(() -> new RuntimeException("사용자를 찾을 수 없습니다."));
        Post post = new Post();

        post.setTitle(request.getTitle());
        post.setContent(request.getContent());

        post.setUser(user);

        post.setViewCount(0);
        post.setCreatedAt(LocalDateTime.now());

        Post savedPost = postRepository.save(post);

        return toResponse(savedPost);
    }

    /**
     * 게시글 목록 조회
     */
    public Page<PostResponse> getPosts(int page, String keyword) {

        Pageable pageable = PageRequest.of(
                page,
                10,
                Sort.by(Sort.Direction.DESC, "id")
        );

        Page<Post> posts;

        if (keyword == null || keyword.trim().isEmpty()) {
            posts = postRepository.findAll(pageable);
        } else {
            posts = postRepository.findByTitleContaining(keyword, pageable);
        }

        return posts.map(this::toResponse);
    }

    /**
     * 게시글 상세조회
     */
    public PostResponse getPost(Long id) {

        Post post = findPost(id);

        return toResponse(post);
    }

    /**
     * 게시글 수정
     */
    public PostResponse updatePost(Long id, PostUpdateRequest request) {


        Post post = findPost(id);

        post.setTitle(request.getTitle());
        post.setContent(request.getContent());

        Post savedPost = postRepository.save(post);

        return toResponse(savedPost);
    }

    /**
     * 게시글 삭제
     */
    public void deletePost(Long id) {

        Post post = findPost(id);

        postRepository.delete(post);
    }

    /**
     * 조회수 증가
     */
    public void increaseViewCount(Long id) {

        Post post = findPost(id);

        post.setViewCount(post.getViewCount() + 1);

        postRepository.save(post);
    }

    /**
     * Entity 조회
     */
    private Post findPost(Long id) {

        return postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Post not found"));
    }

    /**
     * Entity -> DTO 변환
     */
    private PostResponse toResponse(Post post) {

        return PostResponse.builder()
                .id(post.getId())
                .title(post.getTitle())
                .content(post.getContent())
                .userId(post.getUser().getId())
                .nickname(post.getUser().getNickname())
                .viewCount(post.getViewCount())
                .createdAt(post.getCreatedAt())
                .build();
    }

}