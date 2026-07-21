import React, { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

/*글작성 */
function PostForm({ onSuccess, postId, onSaveSuccess, onBack, loginUser  }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
  if (postId) {
    axios.get(`http://localhost:8080/posts/${postId}`)
      .then(res => {
        setTitle(res.data.title);
        setContent(res.data.content);
      });
  }
  }, [postId]);

  const handleSubmit = () => {
  if (postId) {
    // 수정
    axios.put(`http://localhost:8080/posts/${postId}`, {
      title,
      content,
    }).then(() => {
      alert("수정 완료!");
      onSaveSuccess();
      onSuccess();
    });
  } else {
    // 생성
    axios.post("http://localhost:8080/posts", {
      title,
      content,
      userId: loginUser.id
    }).then(() => {
      alert("작성 완료!");
      onSaveSuccess();
      onSuccess();
    });
  }
};

  

  return (
    <div>
      <h2>글 작성</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} />
      <br />
      <textarea value={content} onChange={e => setContent(e.target.value)} />
      <br />
      <p>작성자 : <b>{loginUser.nickname}</b></p>
      <button onClick={handleSubmit}>작성</button>
      <button onClick={onBack}>뒤로가기</button>
    </div>
  );
}

export default PostForm;