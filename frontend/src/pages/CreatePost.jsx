


import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import AppContext from "../context/AppContext";

const CreatePost = () => {
  const { createPost, generateBlog } = useContext(AppContext);

  const navigate = useNavigate();

  const [loadingAI, setLoadingAI] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    imageUrl: "",
  });

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const generateHandler = async () => {
    if (!formData.title.trim()) {
      return alert("Please enter a title first.");
    }

    setLoadingAI(true);

    const data = await generateBlog(formData.title);

    if (data) {
      setFormData((prev) => ({
        ...prev,
        excerpt: data.excerpt,
        content: data.content,
      }));
    }

    setLoadingAI(false);
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const data = await createPost(formData);

    if (data) {
      alert("Post Created Successfully");
      navigate("/");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Create Blog Post
      </h1>

      <form
        onSubmit={submitHandler}
        className="space-y-4"
      >
        <input
          type="text"
          name="title"
          placeholder="Title"
          className="w-full border p-3 rounded"
          value={formData.title}
          onChange={changeHandler}
        />

        <button
          type="button"
          onClick={generateHandler}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          {loadingAI ? "Generating..." : "✨ Generate with AI"}
        </button>

        <input
          type="text"
          name="excerpt"
          placeholder="Excerpt"
          className="w-full border p-3 rounded"
          value={formData.excerpt}
          onChange={changeHandler}
        />

        <input
          type="text"
          name="imageUrl"
          placeholder="Image URL"
          className="w-full border p-3 rounded"
          value={formData.imageUrl}
          onChange={changeHandler}
        />

        <textarea
          name="content"
          rows="12"
          placeholder="Content"
          className="w-full border p-3 rounded"
          value={formData.content}
          onChange={changeHandler}
        />

        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Create Post
        </button>
      </form>
    </div>
  );
};

export default CreatePost;