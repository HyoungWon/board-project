import React, { useState } from "react";
import axios from "axios";

function SignupForm({ onBack }) {

    const [loginId, setLoginId] = useState("");
    const [password, setPassword] = useState("");
    const [passwordCheck, setPasswordCheck] = useState("");
    const [nickname, setNickname] = useState("");
    const [checked, setChecked] = useState(false);

    const handleSignup = () => {

        if (!checked) {

            alert("아이디 중복확인을 해주세요.");

            return;

        }

        if (
            !loginId ||
            !password ||
            !nickname
        ) {
            alert("모든 항목을 입력하세요.");
            return;
        }

        if (password !== passwordCheck) {
            alert("비밀번호가 일치하지 않습니다.");
            return;
        }

        axios.post(
            "http://localhost:8080/users/signup",
            {
                loginId,
                password,
                nickname
            }
        )
        .then(() => {

            alert("회원가입 완료!");

            onBack();

        })
        .catch(err => {

            console.error(err);

            alert("회원가입 실패");

        });

    };

    const handleCheckId = () => {

    if (!loginId) {
        alert("아이디를 입력하세요.");
        return;
    }

    axios
        .get(
            `http://localhost:8080/users/check?loginId=${loginId}`
        )
        .then(res => {

            if (res.data) {

                alert("사용 가능한 아이디입니다.");

                setChecked(true);

            } else {

                alert("이미 사용중인 아이디입니다.");

                setChecked(false);

            }

        })
        .catch(console.error);

    };

    return (

        <div>

            <h2>회원가입</h2>

            <input
                placeholder="아이디"
                value={loginId}
                onChange={(e)=>{
                    setLoginId(e.target.value);
                    setChecked(false);
                }}
            />
            <button
                onClick={handleCheckId}
                style={{marginLeft:"10px"}}
            >
                중복확인
            </button>

            <br/><br/>

            <input
                type="password"
                placeholder="비밀번호"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
            />

            <br/><br/>

            <input
                type="password"
                placeholder="비밀번호 확인"
                value={passwordCheck}
                onChange={(e)=>setPasswordCheck(e.target.value)}
            />

            <br/><br/>

            <input
                placeholder="닉네임"
                value={nickname}
                onChange={(e)=>setNickname(e.target.value)}
            />

            <br/><br/>

            <button onClick={handleSignup}>
                회원가입
            </button>

            <button
                onClick={onBack}
                style={{marginLeft:"10px"}}
            >
                취소
            </button>

        </div>

    );

}

export default SignupForm;