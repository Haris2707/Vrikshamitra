const port = process.env.PORT || 4000;
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const fs = require("fs");
require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const http = require("http");
const socketIo = require("socket.io");

const app = express();
app.use(express.json());
app.use(cors());

// Setup your environment variables
const DATABASE = process.env.DATABASE;
const BASE_URL = process.env.BASE_URL;
const jwtSecret = process.env.JWT_SECRET || "green_guardian";

// Connecting to MongoDB
mongoose
  .connect(DATABASE)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log("Failed to connect to MongoDB", err));

// Setup multer for file uploads
const upload = multer({
  dest: 'upload/', // Customize your storage folder if needed
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit for file upload
});

app.use('/upload/profile_photos', express.static(path.join(__dirname, 'upload/profile_photos')));
app.use('/upload/media', express.static(path.join(__dirname, 'upload/media')));

// API routes
const authRoutes = require("./routes/auth");
app.use("/api", authRoutes); // API routes for login/signup

const userRoutes = require('./routes/userRoutes');
app.use('/api/user', userRoutes);

const messageRoutes = require('./routes/messageRoutes');
app.use('/messages', messageRoutes);

const postRoutes = require("./routes/postRoutes");
app.use("/post", postRoutes);

const spaceRoutes = require('./routes/spaceRoutes');
app.use("/api", spaceRoutes);

const diseaseRoutes = require('./routes/diseaseRoutes');
app.use("/api", diseaseRoutes);

const recommendRoutes = require('./routes/recommendRoutes');
app.use("/api", recommendRoutes);

// HTTP server setup for socket.io
const server = http.createServer(app);

// Integrating socket.io with the HTTP server
const io = socketIo(server, {
  cors: {
    origin: "*", // Allow all origins (You can restrict this as needed)
    methods: ["GET", "POST"]
  }
});

// Socket.io event listeners
io.on('connection', (socket) => {
  console.log('A user connected');
  
  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

// Start the server
server.listen(port, (error) => {
  if (!error) {
    console.log(`Server running on port ${port}`);
  } else {
    console.log("Error: " + error);
  }
});
