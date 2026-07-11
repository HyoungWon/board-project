import React, { useEffect, useState } from "react";
import axios from "axios";

/*글목록 */
/*브랜치 생성 연습용 주석 */
function PostList({ onSelectPost, onCreate, refresh }) {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [keyword, setKeyword] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const pageBlockSize = 5;

  useEffect(() => {
    fetchPosts();
  }, [refresh, page, searchKeyword]);

  const fetchPosts = () => {
  axios.get(`http://localhost:8080/posts?page=${page}&keyword=${searchKeyword}`)
    .then(res => {
      console.log("---------------------",res.data);
      setPosts(res.data.content);
      setTotalPages(res.data.totalPages);
    })
    .catch(err => console.error(err));
  };

  const currentBlock = Math.floor(page / pageBlockSize);

  const startPage = currentBlock * pageBlockSize;

  const endPage = Math.min(
    startPage + pageBlockSize,
    totalPages
  );

  return (
    <div>
      <h2>게시글 목록</h2>
      <button onClick={onCreate}>글 작성하기</button>
      <div style={{ margin: "15px 0" }}>
        <input
          type="text"
          placeholder="제목 검색"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={(e) => {
          if (e.key === "Enter") {
            setSearchKeyword(keyword);
            setPage(0);
          }
          }}
        />

        <button
          onClick={() => {
            setSearchKeyword(keyword);
            setPage(0);
          }}
        >
          검색
        </button>
      </div>
      <ul>
        {posts.map(post => (
          <li key={post.id} onClick={() => onSelectPost(post.id)}>
            {post.id} {post.title} - {post.author}
            <span style={{ marginLeft: "10px", color: "gray"}}>
              {post.viewCount}
            </span>
          </li>
        ))}
      </ul>
      <div style={{ marginTop: "20px" }}>
  <button
    disabled={currentBlock === 0}
    onClick={() =>
      setPage((currentBlock - 1) * pageBlockSize)
    }
  >
    ◀
  </button>

  {Array.from(
    { length: endPage - startPage },
    (_, i) => startPage + i
  ).map(pageNumber => (
    <button
      key={pageNumber}
      onClick={() => setPage(pageNumber)}
      style={{
        margin: "0 3px",
        padding: "5px 10px",
        backgroundColor:
          page === pageNumber ? "#ddd" : "white",
        border: "1px solid #ccc",
        cursor: "pointer"
      }}
    >
      {pageNumber + 1}
    </button>
  ))}

  <button
    disabled={endPage >= totalPages}
    onClick={() =>
      setPage((currentBlock + 1) * pageBlockSize)
    }
  >
    ▶
  </button>
</div>
    </div>
  );
}

export default PostList;