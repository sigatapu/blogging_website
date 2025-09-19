import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./index.css";

const UpdatePostPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const post = location.state; // comes from navigate in ViewPostPage

  const [title, setTitle] = useState(post?.title || "");
  const [summary, setSummary] = useState(post?.summary || "");
  const [file, setFile] = useState(null); // 👈 new image upload

  if (!post) {
    return <p>No post data to update</p>;
  }

  const handleUpdate = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("summary", summary);
    if (file) {
      formData.append("image", file); // 👈 only if new image is selected
    }

    try {
      const res = await fetch(`http://localhost:4000/posts/${post._id}`, {
        method: "PUT",
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Post updated successfully");
        navigate(`/viewPostPage`, {
          state: {
            ...post,
            title: data.post.title,
            summary: data.post.summary,
            image: data.post.image, // ✅ updated from backend
          },
        });
      } else {
        alert(data.message || "❌ Failed to update post");
      }
    } catch (error) {
      console.error("Error updating post:", error);
      alert("❌ Something went wrong!");
    }
  };

  return (
    <div className="create-page-view">
      <h1>Update Post</h1>
      <form onSubmit={handleUpdate}>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Enter summary"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          required
        ></textarea>

        <input type="file" onChange={(e) => setFile(e.target.files[0])} />

        {/* Preview existing image */}
        <div>
          <p>Current Image:</p>
          <img
            src={`http://localhost:4000/uploads/${post.image}`}
            alt={post.title}
            style={{ width: "200px", borderRadius: "8px", marginTop: "10px" }}
          />
        </div>

        <button type="submit" className="form-button create-button">
          Update Post
        </button>
      </form>
    </div>
  );
};

export default UpdatePostPage;
