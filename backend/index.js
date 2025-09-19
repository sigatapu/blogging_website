const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("./models/User");
const Post = require("./models/Post");
const multer = require("multer");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());

// Make uploads folder accessible
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

mongoose
  .connect("mongodb://127.0.0.1:27017/blogging")
  .then(() => console.log("Connected to MongoDB ✅"))
  .catch((err) => console.error(err));

// Secret key (keep in .env in real apps)
const JWT_SECRET = "supersecretkey";

// ================= MULTER CONFIG =================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // save files in uploads folder
  },
  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() + "-" + file.originalname.replace(/\s+/g, "_") // unique filename
    );
  },
});

const upload = multer({ storage });

// ================= REGISTER =================
app.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists ❌" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save new user
    const user = new User({ username, password: hashedPassword });
    await user.save();

    res.status(201).json({ message: "User registered successfully ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error registering user" });
  }
});

// ================= LOGIN =================
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    // Find user
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: "Invalid username or password ❌" });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid username or password ❌" });
    }

    // Generate JWT
    const token = jwt.sign({ id: user._id, username: user.username }, JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({ message: "Login successful ✅", token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error logging in" });
  }
});

// ================= AUTH MIDDLEWARE =================
function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.status(401).json({ message: "Access denied ❌" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // attach user info
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token ❌" });
  }
}
// ================= GET ALL POSTS =================
app.get('/posts',async(req,res)=>{
   try{
    const post = await Post.find();
   res.send(post)
   }catch(e){
    console.log('something went wrong')
   }
})

// ================= CREATE POST =================
app.post("/createPost", authMiddleware, upload.single("image"), async (req, res) => {
  try {
    const { title, summary } = req.body;

    if (!title || !summary || !req.file) {
      return res.status(400).json({ message: "All fields are required ❌" });
    }

    const newPost = new Post({
      username: req.user.username, // comes from JWT
      title,
      summary,
      image: req.file.filename,
    });

    await newPost.save();
    res.json({ message: "Post created successfully ✅", post: newPost });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating post" });
  }
});


// DELETE /posts/:id
app.delete("/posts/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Find the post and delete it
    const deletedPost = await Post.findByIdAndDelete(id);

    if (!deletedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({ message: "Post deleted successfully", deletedPost });
  } catch (error) {
    console.error("Error deleting post:", error);
    res.status(500).json({ message: "Server error while deleting post" });
  }
});

// PUT /posts/:id
// ================= UPDATE POST =================
// ================= UPDATE POST =================
app.put("/posts/:id", upload.single("image"), async (req, res) => {
  try {
    const { id } = req.params;
    const { title, summary } = req.body;

    // Build update object
    let updateData = { title, summary };
    if (req.file) {
      updateData.image = req.file.filename; // new uploaded image
    }

    const updatedPost = await Post.findByIdAndUpdate(id, updateData, { new: true });

    if (!updatedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({
      message: "Post updated successfully ✅",
      post: updatedPost,
    });
  } catch (error) {
    console.error("Error updating post:", error);
    res.status(500).json({ message: "Server error while updating post" });
  }
});




// ================= PROFILE =================
app.get("/profile", authMiddleware, (req, res) => {
  res.json({ message: "Welcome to your profile 🎉", user: req.user });
});

// ================= START SERVER =================
app.listen(4000, () => console.log("Server running on http://localhost:4000 🚀"));
