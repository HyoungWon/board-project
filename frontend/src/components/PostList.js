import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import formatDate from "../utils/dateUtils";
import "../styles/PostList.css";
import { toast } from "react-toastify";

/*글목록 */
function PostList({ onSelectPost, onCreate, onSignup, onLogin, refresh, loginUser, setLoginUser }) {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [keyword, setKeyword] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const pageBlockSize = 5;

  useEffect(() => {
    axios
    .get(`/posts?page=${page}&keyword=${searchKeyword}`)
    .then(res => {
      setPosts(res.data.content);
      setTotalPages(res.data.totalPages);
    })
    .catch(err => console.error(err));
  }, [refresh, page, searchKeyword]);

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

        toast.success("로그아웃 완료!");

    });

  };

  const currentBlock = Math.floor(page / pageBlockSize);

  const startPage = currentBlock * pageBlockSize;

  const endPage = Math.min(
    startPage + pageBlockSize,
    totalPages
  );

  return (
    <div className="page-container">
      <h2 className="page-title" >Board Project</h2>
      <p className="page-subtitle">Spring Boot · React · JWT</p>
      {loginUser ? (

          <div className="top-bar">

              <b>{loginUser.nickname}</b>님 환영합니다.

              <button
                  style={{ marginLeft: "15px" }}
                  onClick={handleLogout}
              >
                  로그아웃
              </button>

          </div>

      ) : (

          <div className="top-buttons">
              <button onClick={onSignup}> 회원가입</button>
              <button onClick={onLogin}>로그인</button>
          </div>

      )}
      
      <div className="top-bar">
        <div className="search-box" >
          <input
            className="search-input"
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
        {loginUser && (
          <button onClick={onCreate}>글 작성하기</button>
        )}
      </div>
      <div className="post-list">

          {posts.map(post => (

              <div
                  key={post.id}
                  className="post-card"
                  onClick={() => onSelectPost(post.id)}
              >

                  {
                      post.imageUrl ?

                      <img
                          className="post-thumbnail"
                          src={`http://localhost:8080${post.imageUrl}`}
                          alt=""
                      />

                      :

                      <div className="empty-thumbnail">No Image</div>

                  }

                  <div className="post-content">

                      <div className="post-title">

                          {post.title}

                      </div>

                      <div className="post-meta">

                          <span>{post.nickname}</span>

                          <span>{formatDate(post.createdAt)}</span>

                          <span>조회수 {post.viewCount}</span>

                      </div>

                  </div>

              </div>

          ))}

      </div>

      <div className="pagination">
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
            className={
                page===pageNumber
                ?"active-page"
                :""
            }
            key={pageNumber}
            onClick={() => setPage(pageNumber)}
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