import React, { useState } from "react";
import PostList from './components/PostList';
import PostDetail from './components/PostDetail';
import PostForm from './components/PostForm';

function App() {
  const [page, setPage] = useState("list");
  const [selectedId, setSelectedId] = useState(null);
  const [editId, setEditId] = useState(null);
  const [refresh, setRefresh] = useState(false);

  if (page === "list") {
    return (
      <PostList
        refresh={refresh} 
        onSelectPost={(id) => {
          setSelectedId(id);
          setPage("detail");
        }}
        onCreate={() => setPage("create")}
      />
    );
  }

  if (page === "detail") {
    return (
      <PostDetail
        postId={selectedId}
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
      onSuccess={() => setPage("list")}
      onSaveSuccess={() => setRefresh(prev => !prev)}
      onBack={() => setPage("list")}
    />
  );
  }
  
}

export default App;
