import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import AdminRoute from "./components/AdminRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PostDetail from "./pages/PostDetail";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/post/:id" element={<PostDetail />} />

        <Route
          path="/create-post"
          element={
            <AdminRoute>
              <CreatePost />
            </AdminRoute>
          }
        />

        <Route
          path="/edit-post/:id"
          element={
            <AdminRoute>
              <EditPost />
            </AdminRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;