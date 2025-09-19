import React, { useEffect, useState } from "react";
import Post from "../../components/Post";
import { useNavigate } from "react-router-dom";
const IndexPage = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  function go(post) {
  navigate("/viewPostPage", { state: post });
}


  useEffect(() => {
    fetch("http://localhost:4000/posts", {
      method: "GET",
    })
      .then((res) => res.json())
      .then((posts) => setData(posts))
      .catch((err) => console.error("Error fetching posts:", err));
  }, []);

  return (
    <div>
      {data.length > 0 ? (
        data.map((post) => (
          <Post
            key={post._id}
            title={post.title}
            summary={post.summary}
            username={post.username}
            image={post.image}
            createdAt={post.createdAt}
            fun={() => go(post)} // pass the clicked post
          />
        ))
      ) : (
        <p>No posts yet</p>
      )}
    </div>
  );
};

export default IndexPage;
