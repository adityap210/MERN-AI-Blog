import { useContext, useEffect, useState } from "react";
import AppContext from "../context/AppContext";

const CommentSection = ({ postId }) => {
  const {
    comments,
    getComments,
    addComment,
    deleteComment,
    user,
    singlePost,
  } = useContext(AppContext);

  const [text, setText] = useState("");

  useEffect(() => {
    getComments(postId);
  }, [postId]);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    await addComment(postId, text);

    setText("");
  };

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-4">
        Comments
      </h2>

      {user && (
        <form
          onSubmit={submitHandler}
          className="mb-6"
        >
          <textarea
            className="border w-full p-3 rounded"
            rows="3"
            placeholder="Write a comment..."
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
          />

          <button
            className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
          >
            Add Comment
          </button>
        </form>
      )}

      {comments.map((comment) => (
        <div
          key={comment._id}
          className="border rounded p-3 mb-3"
        >
          <h3 className="font-bold">
            {comment.userId?.name}
          </h3>

          <p>{comment.text}</p>

          {user &&
            (
              user._id === comment.userId?._id ||
              user._id === singlePost?.author?._id
            ) && (
              <button
                onClick={() =>
                  deleteComment(
                    comment._id,
                    postId
                  )
                }
                className="text-red-500 mt-2"
              >
                Delete
              </button>
            )}
        </div>
      ))}
    </div>
  );
};

export default CommentSection;