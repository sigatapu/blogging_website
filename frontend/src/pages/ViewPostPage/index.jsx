import React,{useContext} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./index.css";
import { authContext } from "../../context/context";


const ViewPostPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const post = location.state; // 👈 gets post object from IndexPage
  const auth = useContext(authContext)

  if (!post) {
    return <p>No post data available</p>; // shows only if user directly visits /viewPostPage
  }

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this post?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:4000/posts/${post._id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        alert("Post deleted successfully");
        navigate("/"); // redirect home
      } else {
        const data = await res.json();
        alert(data.message || "Failed to delete post");
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  // ✅ handle update: just navigate with state
  const handleUpdate = () => {
    navigate("/updatePostPage", { state: post });
  };


  if(auth.name === post.username){
    
  }

  return (
    <div className="post-view">
      <h1>{post.title}</h1>
      <p>@{post.username}</p>

{auth.accountUser?.trim().toLowerCase() === post.username?.trim().toLowerCase() && (
  <div className="post-view-buttons">
    <button onClick={handleUpdate}>Update</button>
    <button onClick={handleDelete}>Delete</button>
  </div>
)}




      <img
        className="post-view-image"
        src={`http://localhost:4000/uploads/${post.image}`}
        alt={post.title}
      />

      <p className="post-view-summary" >{post.summary}</p>
    </div>
  );
};

export default ViewPostPage;
