package com.example.board.controller;

import com.example.board.dto.PostCreateRequest;
import com.example.board.dto.PostResponse;
import com.example.board.dto.PostUpdateRequest;
import com.example.board.entity.Post;
import com.example.board.security.CustomUserDetails;
import com.example.board.service.PostService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/posts")
public class PostController {
    private final PostService postService;

    // CREATE
    @PostMapping
    public PostResponse createPost(
            @Valid @RequestBody PostCreateRequest request, Authentication authentication
    ) {

        CustomUserDetails loginUser = (CustomUserDetails) authentication.getPrincipal();
        return postService.createPost(request, loginUser.getUserId());
    }

    // READ (전체)
    @GetMapping
    public Page<PostResponse> getPosts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(required = false) String keyword
    ) {
        return postService.getPosts(page, keyword);
    }

    // READ (단일)
    @GetMapping("/{id}")
    public PostResponse getPost(@PathVariable Long id) {
        return postService.getPost(id);
    }

    //조회수 증가
    @PostMapping("/{id}/view")
    public void increaseViewCount(@PathVariable long id) {
        postService.increaseViewCount(id);
    }

    // UPDATE
    @PutMapping("/{id}")
    public PostResponse updatePost(
            @PathVariable Long id,
            @Valid @RequestBody PostUpdateRequest request,
            Authentication authentication
    ) {

        CustomUserDetails loginUser = (CustomUserDetails) authentication.getPrincipal();

        return postService.updatePost(
                id,
                request,
                loginUser.getUserId()
        );
    }

    // DELETE
    @DeleteMapping("/{id}")
    public void deletePost(@PathVariable Long id, Authentication authentication
    ) {
        CustomUserDetails loginUser = (CustomUserDetails) authentication.getPrincipal();

        postService.deletePost(id, loginUser.getUserId());
    }

}

