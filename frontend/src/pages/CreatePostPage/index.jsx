import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; 
import "./index.css";
import { authContext } from "../../context/context";

const CreatePostPage = () => {
  const auth = useContext(authContext);
  const accountUser = auth.accountUser; 
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [file, setFile] = useState(null);

  // ✅ Prevent direct navigate inside render
  useEffect(() => {
    if (!auth.login) {
      navigate("/");
    }
  }, [auth.login, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !summary || !file) {
      alert("Please fill all fields!");
      return;
    }

    const formData = new FormData();
    formData.append("username", accountUser);
    formData.append("title", title);
    formData.append("summary", summary);
    formData.append("image", file);

    try {
      const res = await fetch("http://localhost:4000/createPost", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"), // ✅ if using JWT
        },
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Post created successfully!");
        navigate("/");
      } else {
        alert("❌ Failed: " + (data.message || "Unknown error"));
      }
    } catch (err) {
      console.error(err);
      alert("❌ Something went wrong!");
    }
  };

  return (
    <div className="create-page-view">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <textarea
          name="summary"
          placeholder="Enter the Post summary here"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
        ></textarea>

        <div>
          <button type="submit" className="form-button create-button">
            Upload Post
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePostPage;
