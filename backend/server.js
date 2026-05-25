const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

let connectedUsers = 0;

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  connectedUsers++;
  io.emit("users_count", connectedUsers);

  io.emit("welcome", `User Joined: ${socket.id}`);

  socket.on("private_message", ({ receiverId, message }) => {
    io.to(receiverId).emit("receive_private_message", {
      senderId: socket.id,
      message,
    });
  });

  socket.on("join_room", (room) => {
    socket.join(room);

    io.to(room).emit(
      "room_notification",
      `${socket.id} joined room ${room}`
    );
  });

  socket.on("room_message", ({ room, message }) => {
    io.to(room).emit("receive_room_message", {
      senderId: socket.id,
      message,
    });
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id);

    connectedUsers--;

    io.emit("users_count", connectedUsers);
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});