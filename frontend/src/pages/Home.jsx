import { useContext, useEffect } from "react";
import AppContext from "../context/AppContext";
import PostCard from "../components/PostCard";

const Home = () => {
  const { posts, getPosts, loading } =
    useContext(AppContext);

  useEffect(() => {
    getPosts();
  }, []);

  if (loading) {
    return (
      <h1 className="text-center mt-10 text-2xl">
        Loading...
      </h1>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6">
        Latest Blogs
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;