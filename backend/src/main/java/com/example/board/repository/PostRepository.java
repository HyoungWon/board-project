package com.example.board.repository;

import com.example.board.entity.Post;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PostRepository extends JpaRepository<Post, Long> {

    // 제목에 keyword가 포함된 게시글 검색
    Page<Post> findByTitleContaining(String keyword, Pageable pageable);

}
