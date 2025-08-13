import express from "express";
import { Server } from "socket.io";
import { createServer } from "node:http";
import cors from "cors";

const app = express();

app.use(cors());
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:4200",
    methods: ["GET", "POST"],
  },
  transports: ["websocket"],
});

io.on("connection", (socket) => {
  console.log("connection established");
  socket.on("chat:message", (msg) => {
    console.log(msg);
    io.emit("chat:message", msg);
  });
});

app.get("/", (req, res) => {
  return res.status(200).json({ message: "Application is working!" });
});

server.listen(3000, () => {
  console.log("Server started");
});
