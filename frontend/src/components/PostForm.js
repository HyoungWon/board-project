import React, { useState } from "react";
import axios from "../api/axios";
import { useEffect } from "react";
import "../styles/PostForm.css";
import { toast } from "react-toastify";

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
          toast.success("게시글이 수정되었습니다.");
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
      toast.success("게시글이 등록되었습니다.");
      onSaveSuccess();
      onSuccess();
    });
  }
};
  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">{postId ? "게시글 수정" : "새 글 작성"}</h2>
        <input
            className="title-input"
            placeholder="제목을 입력하세요."
            value={title}
            onChange={e=>setTitle(e.target.value)}
        />
        <textarea
            className="content-input"
            placeholder="내용을 입력하세요."
            value={content}
            onChange={e=>setContent(e.target.value)}
        />
        {imageUrl && !imageFile && (
            <div>
                <p>현재 이미지</p>
                <img
                    className="preview-image"
                    src={`http://localhost:8080${imageUrl}`}
                    alt="current"
                    width="250"
                />
                <label className="remove-image">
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
      </div>
      <div className="upload-area">

          <label className="upload-button">
              첨부 이미지
            <input
                type="file"
                accept="image/*"
                onChange={(e)=>
                    setImageFile(e.target.files[0])
                }
            />
          </label>

      </div>
      {imageFile && (
        <div className="preview-wrapper">
          <img className="preview-image" src={URL.createObjectURL(imageFile)} alt="preview" width="250" />
        </div>
      )}
      <div className="writer-box">
          작성자 : 
          <b>{loginUser.nickname}</b>
      </div>
      <div className="button-group">
          <button className="primary-button" onClick={handleSubmit}>
              {postId ? "수정 완료" : "작성하기"}
          </button>
          <button className="secondary-button" onClick={onBack}>
              취소
          </button>
      </div>
    </div>
  );
}

export default PostForm;