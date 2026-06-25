import { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import AppContext from "../context/AppContext";
import CommentSection from "../components/CommentSection";

const PostDetail = () => {
  const { id } = useParams();

  const {
    singlePost,
    getPostById,
    loading,
  } = useContext(AppContext);

  useEffect(() => {
    getPostById(id);
  }, []);

  if (loading) {
    return (
      <h1 className="text-center mt-10">
        Loading...
      </h1>
    );
  }

  if (!singlePost) {
    return <h1>Post Not Found</h1>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {singlePost.imageUrl && (
        <img
          src={singlePost.imageUrl}
          alt={singlePost.title}
          className="w-full h-96 object-cover rounded"
        />
      )}

      <h1 className="text-4xl font-bold mt-5">
        {singlePost.title}
      </h1>

      <p className="text-gray-500 mt-2">
        Author: {singlePost.author?.name}
      </p>

      <div className="mt-6">
        {singlePost.content}
      </div>

      <CommentSection postId={id} />
    </div>
  );
};

export default PostDetail;