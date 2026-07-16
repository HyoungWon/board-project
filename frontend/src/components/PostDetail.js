import React, { useEffect, useState } from "react";
import axios from "axios";
import formatDate from "../utils/dateUtils";

/*글 상세페이지 */
function PostDetail({ postId, onBack, onEdit, onDeleteSuccess }) {
  const [post, setPost] = useState(null);

  useEffect(() => {
    axios.post(`http://localhost:8080/posts/${postId}/view`)
    .then(() => {
      return axios.get(`http://localhost:8080/posts/${postId}`)
    })
    .then(res => {
      setPost(res.data);
    })
    .catch(err => console.error(err));
  }, [postId]);

  if (!post) return <div>로딩중...</div>;

  const handleDelete = () => {
  if (!window.confirm("삭제할까요?")) return;
  axios.delete(`http://localhost:8080/posts/${postId}`)
    .then(() => {
      alert("삭제 완료!");
      onDeleteSuccess();
      onBack(); // 목록으로 이동
    })
    .catch(err => console.error(err));
};

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
      <p>작성자: {post.author}</p>
      <p>작성일: {formatDate(post.createdAt)}</p>
      <button onClick={() => onEdit(postId)}>수정</button>
      <button onClick={handleDelete}>삭제</button>
      <button onClick={onBack}>뒤로가기</button>
    </div>
  );
}

export default PostDetail;