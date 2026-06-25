import { Link } from "react-router-dom";
import { useContext } from "react";
import AppContext from "../context/AppContext";

const PostCard = ({ post }) => {
  const {
    user,
    deletePost,
    getPosts,
  } = useContext(AppContext);

  const deleteHandler = async () => {
    const confirmDelete = window.confirm(
      "Delete this post?"
    );

    if (!confirmDelete) return;

    await deletePost(post._id);

    getPosts();
  };

  return (
    <div className="border rounded-lg shadow-md overflow-hidden">
      {post.imageUrl && (
        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full h-48 object-cover"
        />
      )}

      <div className="p-4">
        <h2 className="text-xl font-bold">
          {post.title}
        </h2>

        <p className="text-gray-600 mt-2">
          {post.excerpt}
        </p>

        <p className="text-sm mt-3">
          By {post.author?.name}
        </p>

        <div className="flex gap-2 mt-4">
          <Link
            to={`/post/${post._id}`}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Read More
          </Link>

          {user?.role === "admin" &&
            user?._id === post.author?._id && (
              <>
                <Link
                  to={`/edit-post/${post._id}`}
                  className="bg-yellow-500 text-white px-4 py-2 rounded"
                >
                  Edit
                </Link>

                <button
                  onClick={deleteHandler}
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>
              </>
            )}
        </div>
      </div>
    </div>
  );
};

export default PostCard;