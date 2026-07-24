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
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class PostService {

    private final PostRepository postRepository;
    private final UserRepository userRepository;
    private final FileService fileService;

    /**
     * CREATE
     */
    public PostResponse createPost(PostCreateRequest request, MultipartFile image, Long userId) throws IOException {

        User user = userRepository.findById(userId).orElseThrow(() -> new IllegalArgumentException("사용자를 찾을 수 없습니다."));
        Post post = new Post();

        post.setTitle(request.getTitle());
        post.setContent(request.getContent());
        post.setUser(user);
        String imageUrl = fileService.saveFile(image);
        post.setImageUrl(imageUrl);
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
    public PostResponse updatePost(
            Long id,
            PostUpdateRequest request,
            MultipartFile image,
            Long userId
    ) throws IOException {

        Post post = findPost(id);

        if (!post.getUser().getId().equals(userId)) {
            throw new AccessDeniedException("수정 권한이 없습니다.");
        }

        // 제목/내용 수정
        post.setTitle(request.getTitle());
        post.setContent(request.getContent());

        // 1. 이미지 제거 체크
        if (request.isRemoveImage()) {

            fileService.deleteFile(post.getImageUrl());

            post.setImageUrl(null);
        }

        // 2. 새 이미지 업로드
        else if (image != null && !image.isEmpty()) {

            // 기존 파일 삭제
            fileService.deleteFile(post.getImageUrl());

            // 새 파일 저장
            String imageUrl = fileService.saveFile(image);

            post.setImageUrl(imageUrl);
        }

        // 아무것도 안 하면 기존 이미지 유지

        Post savedPost = postRepository.save(post);

        return toResponse(savedPost);
    }

    /**
     * 게시글 삭제
     */
    public void deletePost(Long id, Long userId) {

        Post post = findPost(id);

        if (!post.getUser().getId().equals(userId)) {
            throw new AccessDeniedException("삭제 권한이 없습니다.");
        }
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
                .orElseThrow(() -> new IllegalArgumentException("Post not found"));
    }

    /**
     * Entity -> DTO 변환
     */
    private PostResponse toResponse(Post post) {

        return PostResponse.builder()
                .id(post.getId())
                .title(post.getTitle())
                .content(post.getContent())
                .imageUrl(post.getImageUrl())
                .userId(post.getUser().getId())
                .nickname(post.getUser().getNickname())
                .viewCount(post.getViewCount())
                .createdAt(post.getCreatedAt())
                .build();
    }

}