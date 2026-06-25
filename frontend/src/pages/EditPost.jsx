import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AppContext from "../context/AppContext";

const EditPost = () => {
  const {
    singlePost,
    getPostById,
    updatePost,
  } = useContext(AppContext);

  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    imageUrl: "",
  });

  useEffect(() => {
    getPostById(id);
  }, []);

  useEffect(() => {
    if (singlePost) {
      setFormData({
        title: singlePost.title || "",
        excerpt: singlePost.excerpt || "",
        content: singlePost.content || "",
        imageUrl: singlePost.imageUrl || "",
      });
    }
  }, [singlePost]);

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const data = await updatePost(
      id,
      formData
    );

    if (data) {
      alert("Post Updated");
      navigate("/");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Edit Post
      </h1>

      <form
        onSubmit={submitHandler}
        className="space-y-4"
      >
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={changeHandler}
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          name="excerpt"
          value={formData.excerpt}
          onChange={changeHandler}
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          name="imageUrl"
          value={formData.imageUrl}
          onChange={changeHandler}
          className="w-full border p-3 rounded"
        />

        <textarea
          rows="10"
          name="content"
          value={formData.content}
          onChange={changeHandler}
          className="w-full border p-3 rounded"
        />

        <button
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Update Post
        </button>
      </form>
    </div>
  );
};

export default EditPost;