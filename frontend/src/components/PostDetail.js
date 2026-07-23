import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import formatDate from "../utils/dateUtils";

/*글 상세페이지 */
function PostDetail({ postId, onBack, onEdit, onDeleteSuccess,loginUser }) {
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentContent, setCommentContent] = useState("");
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingContent, setEditingContent] = useState("");

  function fetchComments () {
    axios.get(`/posts/${postId}/comments`)
      .then(res => {
        setComments(res.data);
    })
    .catch(err => console.error(err));
  };

  useEffect(() => {
    axios.post(`/posts/${postId}/view`)
    .then(() => {
      return axios.get(`/posts/${postId}`)
    })
    .then(res => {
      setPost(res.data);
    })
    .catch(err => console.error(err));

    fetchComments();
  }, [postId]);

  if (!post) return <div>로딩중...</div>;

  const handleCommentSubmit = () => {

  axios.post(
    `/posts/${postId}/comments`,
    {
      content: commentContent
    }
  )
  .then(() => {

    setCommentContent("");

    fetchComments();

  })
  .catch(err => console.error(err));

  };

  //게시글 삭제
  const handleDelete = () => {
  if (!window.confirm("삭제할까요?")) return;
  axios.delete(`/posts/${postId}`)
    .then(() => {
      alert("삭제 완료!");
      onDeleteSuccess();
      onBack(); // 목록으로 이동
    })
    .catch(err => console.error(err));
  };

  //댓글 수정
  const startEditComment = (comment) => {

  setEditingCommentId(comment.id);
  setEditingContent(comment.content);

  };

  const handleUpdateComment = () => {

  axios.put(
    `/posts/${postId}/comments/${editingCommentId}`,
    {
      content: editingContent
    }
  )
  .then(() => {

    setEditingCommentId(null);
    setEditingContent("");
    fetchComments();

  })
  .catch(err => console.error(err));

  };

  //댓글 삭제
  const handleDeleteComment = (commentId) => {

  if (!window.confirm("댓글을 삭제하시겠습니까?")) return;

  axios.delete(
    `/posts/${postId}/comments/${commentId}`
  )
  .then(() => {

    fetchComments();

  })
  .catch(err => console.error(err));

  };



  return (
    <div>
      <h2>{post.title}</h2>
      {post.imageUrl && (
        <img
            src={`http://localhost:8080${post.imageUrl}`}
            alt="게시글 이미지"
            style={{
                maxWidth: "500px",
                display: "block",
                marginBottom: "20px"
            }}
        />
    )}
      <p>{post.content}</p>
      <p>작성자: {post.nickname}</p>
      <p>작성일: {formatDate(post.createdAt)}</p>
      {loginUser &&
      loginUser.id === post.userId && (

      <>
      <button
      onClick={()=>onEdit(postId)}
      >
      수정
      </button>

      <button
      onClick={handleDelete}
      >
      삭제
      </button>
      </>

      )}
      <hr />
      <h3>댓글</h3>
      {
        comments.map(comment => (

          <div
            key={comment.id}
            style={{
              borderBottom: "1px solid #ddd",
              padding: "10px 0"
            }}
          >

            {
              editingCommentId === comment.id ?

              <>

                <p>
                작성자 : {loginUser.nickname}
                </p>

                <br /><br />

                <textarea
                  rows="4"
                  cols="50"
                  value={editingContent}
                  onChange={(e) =>
                    setEditingContent(e.target.value)
                  }
                />

                <br /><br />

                <button onClick={handleUpdateComment}>
                  저장
                </button>

                <button
                  onClick={() =>
                    setEditingCommentId(null)
                  }
                >
                  취소
                </button>

              </>

              :

              <>

                <b>{comment.nickname}</b>

                <p>{comment.content}</p>

                <small>
                  {formatDate(comment.createdAt)}
                </small>

                <br /><br />

                {loginUser && loginUser.id === comment.userId && (
                  <>

                  <button
                  onClick={() =>
                      startEditComment(comment)
                    }
                  >
                    수정
                  </button>

                  <button
                    onClick={() =>
                      handleDeleteComment(comment.id)
                    }
                  >
                    삭제
                  </button>
                    </>
                )}
                
                

              </>

            }

          </div>

        ))
      }
      <hr />
      <h3>댓글 작성</h3>

      <br /><br />

      {loginUser ? (
        <>
        <textarea
          placeholder="댓글을 입력하세요."
          rows="4"
          cols="50"
          value={commentContent}
          onChange={(e) =>
            setCommentContent(e.target.value)
          }
        />
        <br /><br />
        <button onClick={handleCommentSubmit}>
          댓글 작성
        </button>
        </>
      ) : (
        <p>
        로그인 후 댓글을 작성할 수 있습니다.
        </p>
      )}

      
      <button onClick={onBack}>뒤로가기</button>
    </div>
  );
}

export default PostDetail;