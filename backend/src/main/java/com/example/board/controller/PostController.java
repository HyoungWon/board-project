package com.example.board.controller;

import com.example.board.dto.PostCreateRequest;
import com.example.board.dto.PostResponse;
import com.example.board.dto.PostUpdateRequest;
import com.example.board.entity.Post;
import com.example.board.service.PostService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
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
            @RequestBody PostCreateRequest request
    ) {

        return postService.createPost(request);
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
            @RequestBody PostUpdateRequest request
    ) {

        return postService.updatePost(id, request);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public void deletePost(@PathVariable Long id) {
        postService.deletePost(id);
    }

}

