import React, { useState, useEffect } from "react";
import PostList from './components/PostList';
import PostDetail from './components/PostDetail';
import PostForm from './components/PostForm';
import SignupForm from "./components/SignupForm";
import LoginForm from "./components/LoginForm";

function App() {
  const [page, setPage] = useState("list");
  const [selectedId, setSelectedId] = useState(null);
  const [editId, setEditId] = useState(null);
  const [refresh, setRefresh] = useState(false);
  const [loginUser, setLoginUser] = useState(null);
  useEffect(() => {

    const savedUser =
        localStorage.getItem("loginUser");

    if (savedUser) {

        setLoginUser(
            JSON.parse(savedUser)
        );

    }

  }, []);

  if (page === "list") {
    return (
      <PostList
        refresh={refresh} 
        loginUser={loginUser}
        setLoginUser={setLoginUser}
        onSelectPost={(id) => {
          setSelectedId(id);
          setPage("detail");
        }}
        onCreate={() => setPage("create")}
        onSignup={()=> setPage("signup")}
        onLogin={() => setPage("login")}
      />
    );
  }

  if (page === "detail") {
    return (
      <PostDetail
        postId={selectedId}
        loginUser={loginUser}
        onBack={() => setPage("list")}
        onEdit={(id) => {
          setEditId(id);
          setPage("edit");
        }}
        onDeleteSuccess={() => setRefresh(prev => !prev)}
      />
    );
  }

  if (page === "create") {
    return (
      <PostForm
        loginUser={loginUser}
        onSuccess={() => setPage("list")}
        onSaveSuccess={() => setRefresh(prev => !prev)}
        onBack={() => setPage("list")}
      />
    );
  }

  if (page === "edit") {
  return (
    <PostForm
      postId={editId}
      loginUser={loginUser}
      onSuccess={() => setPage("list")}
      onSaveSuccess={() => setRefresh(prev => !prev)}
      onBack={() => setPage("list")}
    />
  );
  }

  if(page === "signup") {
    return (
      <SignupForm onBack={() => setPage("list")}></SignupForm>
    );
  }

  if (page === "login") {
  return (
    <LoginForm
      onBack={() => setPage("list")}
      setLoginUser={setLoginUser}
    />
  );
}
  
}

export default App;
