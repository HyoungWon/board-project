package com.example.board.service;

import com.example.board.dto.PostCreateRequest;
import com.example.board.dto.PostUpdateRequest;
import com.example.board.entity.Post;
import com.example.board.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;


@Service
@RequiredArgsConstructor
public class PostService {
    private final PostRepository postRepository;

    // CREATE
    public Post createPost(PostCreateRequest request) {

        Post post = new Post();

        post.setTitle(request.getTitle());
        post.setContent(request.getContent());
        post.setAuthor(request.getAuthor());

        post.setViewCount(0);
        post.setCreatedAt(LocalDateTime.now());

        return postRepository.save(post);
    }

    // READ (전체)
    public Page<Post> getPosts(int page, String keyword) {

        Pageable pageable = PageRequest.of(
                page,
                10,
                Sort.by(Sort.Direction.DESC, "id")
        );

        if(keyword == null || keyword.trim().isEmpty()){
            return postRepository.findAll(pageable);
        }

        return postRepository.findByTitleContaining(keyword, pageable);

    }

    // READ (단일)
    public Post getPost(Long id) {
        return postRepository.findById(id).orElseThrow(() -> new RuntimeException("Post not found"));

    }

    // UPDATE
    public Post updatePost(Long id, PostUpdateRequest request) {
        Post post = getPost(id);
        post.setTitle(request.getTitle());
        post.setContent(request.getContent());
        post.setAuthor(request.getAuthor());
        return postRepository.save(post);
    }

    // DELETE
    public void deletePost(Long id) {
        postRepository.deleteById(id);
    }

    // 조회수 증가 메서드
    public void increaseViewCount(Long id) {
        Post post = postRepository.findById(id).orElseThrow(() -> new RuntimeException("Post not found"));

        post.setViewCount(post.getViewCount() + 1);

        postRepository.save(post);
    }

}
