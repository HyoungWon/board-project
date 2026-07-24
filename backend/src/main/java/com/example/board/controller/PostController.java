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
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/posts")
public class PostController {
    private final PostService postService;

    // CREATE
    @PostMapping(consumes = "multipart/form-data")
    public PostResponse createPost(
            @Valid @RequestPart("post") PostCreateRequest request, @RequestPart(value = "image", required = false) MultipartFile image, Authentication authentication
    ) throws IOException {

        CustomUserDetails loginUser = (CustomUserDetails) authentication.getPrincipal();
        System.out.println("---------------------------" + authentication);
        System.out.println("---------------------------" + authentication.getPrincipal());
        if(authentication == null){
            System.out.println("authentication == null");
        }
        return postService.createPost(request, image, loginUser.getUserId());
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
    @PutMapping(value = "/{id}", consumes = "multipart/form-data")
    public PostResponse updatePost(
            @PathVariable Long id,
            @Valid @RequestPart("post") PostUpdateRequest request,
            @RequestPart(value = "image", required = false)
            MultipartFile image,
            Authentication authentication
    ) throws IOException {

        CustomUserDetails loginUser =
                (CustomUserDetails) authentication.getPrincipal();

        return postService.updatePost(
                id,
                request,
                image,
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

