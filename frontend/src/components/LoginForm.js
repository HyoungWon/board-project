import React, { useState } from "react";
import axios from "../api/axios";

//로그인화면
function LoginForm({ onBack, setLoginUser }) {

  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if (!loginId || !password) {
      alert("아이디와 비밀번호를 입력하세요.");
      return;
    }

    axios.post(
      "/users/login",
      {
        loginId,
        password
      }
    )
    .then(res => {
        // 브라우저에 저장
        localStorage.setItem(
            "loginUser",
            JSON.stringify(res.data)
        );

        localStorage.setItem(
          "accessToken",
          res.data.token
        );

        localStorage.setItem(
          "refreshToken",
          res.data.refreshToken
        );

        // React 상태 저장
        setLoginUser(res.data);

        alert("로그인 성공!");

        onBack();

    })
    .catch(err => {

      console.error(err);

      alert("로그인 실패");

    });

  };

  return (

    <div>

      <h2>로그인</h2>

      <input
        placeholder="아이디"
        value={loginId}
        onChange={(e) =>
          setLoginId(e.target.value)
        }
      />

      <br /><br />

      <input
        type="password"
        placeholder="비밀번호"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <br /><br />

      <button onClick={handleLogin}>
        로그인
      </button>

      <button
        onClick={onBack}
        style={{ marginLeft: "10px" }}
      >
        취소
      </button>

    </div>

  );

}

export default LoginForm;