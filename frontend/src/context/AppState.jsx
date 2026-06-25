import { useState, useEffect } from "react";
import AppContext from "./AppContext";
import API from "../services/api";

const AppState = ({ children }) => {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [singlePost, setSinglePost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadUser = async () => {
    try {
      const { data } = await API.get("/auth/me");
      setUser(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (localStorage.getItem("token")) {
      loadUser();
    }
  }, []);

  const register = async (formData) => {
    try {
      const { data } = await API.post("/auth/register", formData);
      return data;
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  const login = async (email, password) => {
    try {
      const { data } = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", data.token);

      setUser(data);

      return data;
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

 

  const getPosts = async () => {
  setLoading(true);

  const { data } = await API.get("/posts");

  setPosts(data);

  setLoading(false);
};

 

  const getPostById = async (id) => {
  setLoading(true);

  const { data } = await API.get(`/posts/${id}`);

  setSinglePost(data);

  setLoading(false);
};

  const getComments = async (postId) => {
    const { data } = await API.get(`/comments/${postId}`);
    setComments(data);
  };

  const addComment = async (postId, text) => {
    await API.post(`/comments/${postId}`, {
      text,
    });

    getComments(postId);
  };

  const deleteComment = async (commentId, postId) => {
    await API.delete(`/comments/${commentId}`);

    getComments(postId);
  };
  
  const createPost = async (postData) => {
    try {
      const { data } = await API.post("/posts", postData);
      return data;
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  const deletePost = async (postId) => {
    try {
      await API.delete(`/posts/${postId}`);
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  const updatePost = async (postId, postData) => {
    try {
      const { data } = await API.put(`/posts/${postId}`, postData);

      return data;
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

 const generateBlog = async (title) => {
  try {
    const { data } = await API.post("/ai/generate-blog", {
      title,
    });

    return data;
  } catch (error) {
    alert(error.response?.data?.message || "Failed to generate blog");
  }
};

  return (
    <AppContext.Provider
      value={{
        user,
        posts,
        singlePost,
        comments,
        loading,
        register,
        login,
        logout,
        getPosts,
        getPostById,
        getComments,
        addComment,
        deleteComment,
        createPost,
        deletePost,
        updatePost,
        generateBlog,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppState;
