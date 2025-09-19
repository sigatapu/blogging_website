import React, { useState } from "react";
import "./index.css";

const RegisterPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); 

    try {
      const response = await fetch("http://localhost:4000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {alert("Registration successful ");}
      else {alert("Registration failed  (User may already exist)");}


    } catch (err) {
      console.error(err);
      alert("Something went wrong ");
    }
  };

  return (
    <div className="main">
      <form className="register login-register" onSubmit={handleSubmit}>
        <h1>Register</h1>
        <input
          type="text"
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div>
          <button type="submit" className="form-button">
            Register
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegisterPage;
