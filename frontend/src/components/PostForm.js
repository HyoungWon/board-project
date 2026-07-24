import React, { useState } from "react";
import axios from "../api/axios";
import { useEffect } from "react";

/*글작성 */
function PostForm({ onSuccess, postId, onSaveSuccess, onBack, loginUser  }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [removeImage, setRemoveImage] = useState(false);

  useEffect(() => {
  if (postId) {
    axios.get(`/posts/${postId}`)
      .then(res => {
        setTitle(res.data.title);
        setContent(res.data.content);
        setImageUrl(res.data.imageUrl);
      });
  }
  }, [postId]);

  const handleSubmit = () => {
  if (postId) {
    // 수정
    const formData = new FormData();
    formData.append(
        "post",
        new Blob(
            [
                JSON.stringify({
                    title,
                    content,
                    removeImage
                })
            ],
            { type: "application/json" }
        )
    );

  if (imageFile) {
      formData.append("image", imageFile);
  }

  axios.put(`/posts/${postId}`, formData)
      .then(() => {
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
      if(imageFile) {
        formData.append("image", imageFile);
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
      {imageUrl && !imageFile && (
          <div>
              <p>현재 이미지</p>
              <img
                  src={`http://localhost:8080${imageUrl}`}
                  alt="current"
                  width="250"
              />

              <br />

              <label>
                  <input
                      type="checkbox"
                      checked={removeImage}
                      onChange={(e) =>
                          setRemoveImage(e.target.checked)
                      }
                  />
                  이미지 제거
              </label>
          </div>
      )}
      <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])}/>
      {imageFile && (
        <img src={URL.createObjectURL(imageFile)} alt="preview" width="250" />
      )}
      <br />
      <p>작성자 : <b>{loginUser.nickname}</b></p>
      <button onClick={handleSubmit}>작성</button>
      <button onClick={onBack}>뒤로가기</button>
    </div>
  );
}

export default PostForm;