import React, { useState } from "react";
import axios from "../api/axios";
import { useEffect } from "react";

/*글작성 */
function PostForm({ onSuccess, postId, onSaveSuccess, onBack, loginUser  }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
  if (postId) {
    axios.get(`/posts/${postId}`)
      .then(res => {
        setTitle(res.data.title);
        setContent(res.data.content);
      });
  }
  }, [postId]);

  const handleSubmit = () => {
  if (postId) {
    // 수정
    axios.put(`/posts/${postId}`, {
      title,
      content,
    }).then(() => {
      alert("수정 완료!");
      onSaveSuccess();
      onSuccess();
    });
  } else {
    // 생성
    const formData = new FormData();
    formData.append(
      "post",
       new Blob(
        [
          JSON.stringify({
            title,
            content
          })
        ],
        {
          type:"application/json"
        }
       )
      );
      if(image) {
        formData.append("image", image);
      }
    axios.post(
      "/posts",
      formData
    ).then(() => {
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
      <br />
      <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])}/>
      {image && (
        <img src={URL.createObjectURL(image)} alt="preview" width="250" />
      )}
      <br />
      <p>작성자 : <b>{loginUser.nickname}</b></p>
      <button onClick={handleSubmit}>작성</button>
      <button onClick={onBack}>뒤로가기</button>
    </div>
  );
}

export default PostForm;