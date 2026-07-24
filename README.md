# 📌 Board Project

Spring Boot와 React를 기반으로 개발한 **JWT 인증 게시판 프로젝트**입니다.

기본적인 게시판 CRUD 기능뿐만 아니라 JWT 인증/인가, Refresh Token, Spring Security, 이미지 업로드, 댓글 기능, 전역 예외 처리, DTO Validation 등을 적용하여 실제 서비스 구조를 경험하는 것을 목표로 개발했습니다.

---

# 📷 프로젝트 화면

> (스크린샷 추가 예정)

* 게시글 목록
* 게시글 상세
* 로그인
* 회원가입
* 게시글 작성
* 게시글 수정

---

# 🚀 기술 스택

## Backend

* Java 21
* Spring Boot
* Spring Security
* Spring Data JPA
* JWT
* MySQL
* Gradle

## Frontend

* React
* Axios
* React Hooks
* React Toastify

## Database

* MySQL

## Version Control

* Git
* GitHub

---

# 📂 프로젝트 구조

```
board-project
│
├── backend
│   ├── controller
│   ├── service
│   ├── repository
│   ├── entity
│   ├── dto
│   ├── config
│   ├── security
│   └── exception
│
└── frontend
    ├── components
    ├── api
    ├── styles
    └── utils
```

---

# ✨ 주요 기능

## 회원

* 회원가입
* 로그인
* 로그아웃
* JWT 인증
* Refresh Token 재발급

---

## 게시글

* 게시글 작성
* 게시글 조회
* 게시글 수정
* 게시글 삭제
* 게시글 검색
* 페이지네이션
* 조회수 증가

---

## 댓글

* 댓글 작성
* 댓글 조회
* 댓글 수정
* 댓글 삭제

---

## 이미지

* 이미지 업로드
* 이미지 변경
* 이미지 삭제
* 이미지 미리보기

---

## 권한

* JWT 인증
* Spring Security 적용
* 작성자만 수정 가능
* 작성자만 삭제 가능

---

## 예외 처리

* @RestControllerAdvice
* DTO Validation
* HTTP Status 반환

---

# 🔐 인증 구조

```
Client

      │

      ▼

Login

      │

      ▼

Access Token
Refresh Token

      │

      ▼

API 요청

      │

      ▼

JWT Filter

      │

      ▼

Spring Security

      │

      ▼

Controller
```

Access Token은 API 인증에 사용하며, 만료 시 Refresh Token을 이용하여 새로운 Access Token을 발급받도록 구현했습니다.

---

# 📁 이미지 업로드 구조

```
React

      │

Multipart/FormData

      │

      ▼

Spring Boot

      │

FileService

      │

      ▼

upload/

      │

      ▼

DB에는 이미지 URL 저장
```

---

# 📄 REST API

## User

| Method | URL            | 설명               |
| ------ | -------------- | ---------------- |
| POST   | /users/signup  | 회원가입             |
| POST   | /users/login   | 로그인              |
| POST   | /users/logout  | 로그아웃             |
| POST   | /users/refresh | Access Token 재발급 |
| GET    | /users/check   | 아이디 중복확인         |

---

## Post

| Method | URL         |
| ------ | ----------- |
| GET    | /posts      |
| GET    | /posts/{id} |
| POST   | /posts      |
| PUT    | /posts/{id} |
| DELETE | /posts/{id} |

---

## Comment

| Method | URL                              |
| ------ | -------------------------------- |
| GET    | /posts/{id}/comments             |
| POST   | /posts/{id}/comments             |
| PUT    | /posts/{id}/comments/{commentId} |
| DELETE | /posts/{id}/comments/{commentId} |

---

# 📚 프로젝트를 진행하며 적용한 내용

* JWT 기반 인증
* Refresh Token 구현
* Spring Security 적용
* Axios Interceptor
* DTO Validation
* Global Exception Handling
* Owner Check
* Multipart File Upload
* Pagination
* Search
* Git Branch 전략
* CSS 리팩터링

---

# 💡 트러블 슈팅

### React StrictMode로 조회수가 2번 증가

개발 중 조회수가 두 번 증가하는 문제가 발생했습니다.

원인을 분석한 결과 React StrictMode에서 useEffect가 두 번 실행되는 것이 원인이었으며, 실제 운영 환경에서는 발생하지 않는다는 점을 확인하고 조회수 증가 로직을 개선했습니다.

---

### Multipart 이미지 업로드 500 Error

이미지 업로드 시 `Maximum upload size exceeded` 오류가 발생했습니다.

application.yml에 Multipart 업로드 용량을 설정하여 문제를 해결했습니다.

---

### JWT 인증 후 이미지 접근 403

이미지 업로드는 성공했지만 브라우저에서 이미지를 조회할 수 없는 문제가 발생했습니다.

Spring Security에서 `/upload/**` 경로를 `permitAll()`로 허용하여 해결했습니다.

---

# 🌱 향후 개선 예정

* 좋아요 기능
* 게시글 카테고리
* 프로필 이미지
* AWS S3 이미지 저장
* Docker 배포
* GitHub Actions CI/CD
* Redis Refresh Token
* Swagger API 문서
* QueryDSL 적용

---

# 👨‍💻 개발자

김형원

Backend Developer

GitHub

https://github.com/HyoungWon/board-project
