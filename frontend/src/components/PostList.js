import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import formatDate from "../utils/dateUtils";
import "../PostList.css";

/*글목록 */
function PostList({ onSelectPost, onCreate, onSignup, onLogin, refresh, loginUser, setLoginUser }) {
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
  axios
    .get(`/posts?page=${page}&keyword=${searchKeyword}`)
    .then(res => {
      setPosts(res.data.content);
      setTotalPages(res.data.totalPages);
    })
    .catch(err => console.error(err));
  };

  const handleLogout = () => {

    if (!window.confirm("로그아웃 하시겠습니까?")) {
        return;
    }

    axios.post("/users/logout", {
        refreshToken: localStorage.getItem("refreshToken")
    })
    .finally(() => {

        localStorage.removeItem("loginUser");

        localStorage.removeItem("accessToken");

        localStorage.removeItem("refreshToken");

        setLoginUser(null);

        alert("로그아웃 되었습니다.");

    });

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
      {loginUser ? (

          <div style={{ marginBottom: "15px" }}>

              <b>{loginUser.nickname}</b>님 환영합니다.

              <button
                  style={{ marginLeft: "15px" }}
                  onClick={handleLogout}
              >
                  로그아웃
              </button>

          </div>

      ) : (

          <div style={{ marginBottom: "15px" }}>

              <button onClick={onSignup}>
                  회원가입
              </button>

              <button
                  onClick={onLogin}
                  style={{ marginLeft: "10px" }}
              >
                  로그인
              </button>

          </div>

      )}
      {loginUser && (
        <button onClick={onCreate}>글 작성하기</button>
      )}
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

      <table
        className="post-table"
        border="1"
        cellPadding="10"
        >
          <thead>
            <tr>
              <th width="8%">번호</th>
              <th >제목</th>
              <th width="15%">작성자</th>
              <th width="20%">작성일</th>
              <th width="10%">조회수</th>
            </tr>
          </thead>
          <tbody>
            {posts.map(post => (
              <tr
                key={post.id}
              >
                <td align="center">{post.id}</td>

                <td
                 className="post-title"
                 onClick={() => onSelectPost(post.id)} 
                >
                  {post.imageUrl && (
                    <img
                        src={`http://localhost:8080${post.imageUrl}`}
                        width="70"
                    />
                  )}
                  <br/>
                  {post.title}
                </td>
                
                  
                
                <td align="center">{post.nickname}</td>

                <td align="center">
                  {formatDate(post.createdAt)}
                </td>

                <td align="center">
                  {post.viewCount}
                </td>
              </tr>
            ))}
          </tbody>
      </table>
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