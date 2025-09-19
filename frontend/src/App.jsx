import React, { useState, useEffect } from "react";
import Post from "./components/Post";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import IndexPage from "./pages/IndexPage";
import CreatePostPage from "./pages/CreatePostPage";
import { authContext } from "./context/context";
import ProfilePage from "./pages/ProfilePage";
import UpdatePostPage from "./pages/UpdatePostPage";
import ViewPostPage from "./pages/ViewPostPage";

const App = () => {
  const [login, setLogin] = useState(false);
  const [accountUser, setAccountUser] = useState("");

  // 👇 Load from localStorage on refresh
  useEffect(() => {
    const savedLogin = localStorage.getItem("login");
    const savedUser = localStorage.getItem("accountUser");

    if (savedLogin === "true" && savedUser) {
      setLogin(true);
      setAccountUser(savedUser);
    }
  }, []);

  // 👇 Save to localStorage when login/accountUser changes
  useEffect(() => {
    localStorage.setItem("login", login);
    localStorage.setItem("accountUser", accountUser);
  }, [login, accountUser]);

  return (
    <main>
      <authContext.Provider value={{ login, setLogin, accountUser, setAccountUser }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<IndexPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/createPostPage" element={<CreatePostPage />} />
          <Route path="/profilePage" element={<ProfilePage />} />
          <Route path="/updatePostPage" element={<UpdatePostPage />} />
          <Route path="/viewPostPage" element={<ViewPostPage />} />
        </Routes>
      </authContext.Provider>
    </main>
  );
};

export default App;
