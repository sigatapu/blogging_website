import React from "react";
import "./index.css";

const Post = ({ title, summary, username, image, createdAt,fun }) => {
  const postDate = new Date(createdAt).toLocaleDateString();

  return (
    <div className="post" onClick={fun} >
      <div className="post-image">
        <img
          src={`http://localhost:4000/uploads/${image}`  } // ✅ assumes images are served from /uploads
          alt={title}
          height="250px"
        />
      </div>
      <div className="post-details">
        <h2 className="post-title" >{title}</h2>
        <p className="author">
          @ <a href="">{username}</a> • {postDate}
        </p>
        <p className="info">{summary}</p>
      </div>
    </div>
  );
};

export default Post;
