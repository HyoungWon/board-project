import React, { useState } from "react";
import axios from "../api/axios";
import "../styles/LoginForm.css";
import { toast } from "react-toastify";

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

        toast.success("로그인되었습니다.");

        onBack();

    })
    .catch(err => {

      console.error(err);

      toast.error("아이디 또는 비밀번호가 올바르지 않습니다.");

    });

  };

  return (

      <div className="login-container">

          <div className="login-card">

              <h2 className="login-title">
                  로그인
              </h2>

              <div className="login-group">

                  <input
                      className="login-input"
                      placeholder="아이디"
                      value={loginId}
                      onChange={(e) =>
                          setLoginId(e.target.value)
                      }
                  />

                  <input
                      className="login-input"
                      type="password"
                      placeholder="비밀번호"
                      value={password}
                      onChange={(e) =>
                          setPassword(e.target.value)
                      }
                  />

              </div>

              <div className="login-button-group">

                  <button
                      className="secondary-button"
                      onClick={onBack}
                  >
                      취소
                  </button>

                  <button
                      className="primary-button"
                      onClick={handleLogin}
                  >
                      로그인
                  </button>

              </div>

          </div>

      </div>

  );

}

export default LoginForm;