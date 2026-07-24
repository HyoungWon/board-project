import React, { useState } from "react";
import axios from "../api/axios";
import "../styles/SignupForm.css";
import { toast } from "react-toastify";

function SignupForm({ onBack }) {

    const [loginId, setLoginId] = useState("");
    const [password, setPassword] = useState("");
    const [passwordCheck, setPasswordCheck] = useState("");
    const [nickname, setNickname] = useState("");
    const [checked, setChecked] = useState(false);

    const handleSignup = () => {

        if (!checked) {

            toast.error("이미 사용중인 아이디입니다.");

            return;

        }

        if (
            !loginId ||
            !password ||
            !nickname
        ) {
            toast.error("모든 항목을 입력하세요.");
            return;
        }

        if (password !== passwordCheck) {
            toast.error("비밀번호가 일치하지 않습니다.");
            return;
        }

        axios.post(
            "/users/signup",
            {
                loginId,
                password,
                nickname
            }
        )
        .then(() => {

            toast.success("회원가입 완료!");

            onBack();

        })
        .catch(err => {

            console.error(err);

            toast.error("회원가입 실패");

        });

    };

    const handleCheckId = () => {

    if (!loginId) {
        toast.error("아이디를 입력하세요.");
        return;
    }

    axios
        .get(
            `/users/check?loginId=${loginId}`
        )
        .then(res => {

            if (res.data) {

                toast.success("사용 가능한 아이디입니다.");

                setChecked(true);

            } else {

                toast.error("이미 사용중인 아이디입니다.");

                setChecked(false);

            }

        })
        .catch(console.error);

    };

    return (

        <div className="signup-container">

            <div className="signup-card">

                <h2 className="signup-title">
                    회원가입
                </h2>

                <div className="signup-group">

                    <div className="signup-id-row">

                        <input
                            className="signup-input"
                            placeholder="아이디"
                            value={loginId}
                            onChange={(e)=>{
                                setLoginId(e.target.value);
                                setChecked(false);
                            }}
                        />

                        <button
                            className="secondary-button"
                            onClick={handleCheckId}
                        >
                            중복확인
                        </button>

                    </div>

                    <input
                        className="signup-input"
                        type="password"
                        placeholder="비밀번호"
                        value={password}
                        onChange={(e)=>
                            setPassword(e.target.value)
                        }
                    />

                    <input
                        className="signup-input"
                        type="password"
                        placeholder="비밀번호 확인"
                        value={passwordCheck}
                        onChange={(e)=>
                            setPasswordCheck(e.target.value)
                        }
                    />

                    <input
                        className="signup-input"
                        placeholder="닉네임"
                        value={nickname}
                        onChange={(e)=>
                            setNickname(e.target.value)
                        }
                    />

                </div>

                <div className="signup-button-group">

                    <button
                        className="secondary-button"
                        onClick={onBack}
                    >
                        취소
                    </button>

                    <button
                        className="primary-button"
                        onClick={handleSignup}
                    >
                        회원가입
                    </button>

                </div>

            </div>

        </div>

    );

}

export default SignupForm;