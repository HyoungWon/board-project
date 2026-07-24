import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import formatDate from "../utils/dateUtils";
import "../styles/PostDetail.css";
import { toast } from "react-toastify";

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

  if (!post) return <div>로그인 후 이용해주세요...</div>;

  const handleCommentSubmit = () => {

  axios.post(
    `/posts/${postId}/comments`,
    {
      content: commentContent
    }
  )
  .then(() => {

    toast.success("댓글이 등록되었습니다.");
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
      toast.success("삭제 완료!");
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
    toast.success("댓글이 수정되었습니다.");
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
    <div className="detail-container">
      <h2 className="detail-title">{post.title}</h2>
      {post.imageUrl && (
        <img
          className="detail-image"
            src={`http://localhost:8080${post.imageUrl}`}
            alt="게시글 이미지"
        />
      )}

      <div className="detail-content">
          {post.content}
      </div>

      <div className="detail-info">
          <span>
              작성자 : {post.nickname}
          </span>
          <span>
              작성일 : {formatDate(post.createdAt)}
          </span>
          <span>
              조회수 : {post.viewCount}
          </span>
      </div>

      {loginUser &&
      loginUser.id === post.userId && (

      <div className="detail-button-group">

          <button
            className="primary-button"
              onClick={()=>onEdit(postId)}
          >
              수정
          </button>

          <button
              className="danger-button"
              onClick={handleDelete}
          >
              삭제
          </button>

      </div>

      )}
      <hr />
      <h3 className="comment-title">댓글</h3>
      {
        comments.map(comment => (

          <div
            key={comment.id}
            className="comment-card"
          >

            {
              editingCommentId === comment.id ?

              <>

                <div className="comment-edit">

                    <div className="comment-edit-author">
                        작성자 : {loginUser.nickname}
                    </div>

                    <textarea
                        className="comment-textarea"
                        rows="4"
                        value={editingContent}
                        onChange={(e)=>
                            setEditingContent(e.target.value)
                        }
                    />

                    <div className="comment-edit-buttons">
                        <button
                            className="primary-button"
                            onClick={handleUpdateComment}
                        >
                            저장
                        </button>

                        <button
                            className="secondary-button"
                            onClick={() =>
                                setEditingCommentId(null)
                            }
                        >
                            취소
                        </button>
                    </div>
                </div>

              </>

              :

              <>

                <div className="comment-header">
                    <b>
                        {comment.nickname}
                    </b>
                </div>

                <div className="comment-content">
                    {comment.content}
                </div>

                <div className="comment-footer">
                    {formatDate(comment.createdAt)}
                </div>

                <br /><br />

                {loginUser && loginUser.id === comment.userId && (
                  <>
                  <div className="comment-actions">

                      <button
                          className="primary-button"
                          onClick={() => startEditComment(comment)}
                      >
                          수정
                      </button>

                      <button
                          className="danger-button"
                          onClick={() => handleDeleteComment(comment.id)}
                      >
                          삭제
                      </button>

                  </div>
                  </>
                )}
                
              </>

            }

          </div>

        ))
      }
      <hr />
        <h3>댓글 작성</h3>

        {loginUser ? (
          <div className="comment-editor">

              <textarea
                  className="comment-textarea"
                  placeholder="댓글을 입력하세요."
                  rows="5"
                  value={commentContent}
                  onChange={(e)=>
                      setCommentContent(e.target.value)
                  }

              />

              <div className="comment-editor-buttons">
                  <button
                      className="primary-button"
                      onClick={handleCommentSubmit}
                  >
                      댓글 작성
                  </button>
              </div>
          </div>
      ) : (
        <div className="comment-login-message">
            로그인 후 댓글을 작성할 수 있습니다.
        </div>
      )}

      
      <div className="detail-footer">
          <button
              className="secondary-button"
              onClick={onBack}
          >
              목록으로
          </button>
      </div>
    </div>
  );
}

export default PostDetail;