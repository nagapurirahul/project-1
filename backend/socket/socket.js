import { Server } from "socket.io";

let io;

export default function initSocket(server) {
  io = new Server(server, {
    cors: { origin: "*" }
  });

  io.on("connection", socket => {

    socket.on("join-match", matchId => {
      socket.join(matchId);
    });

    socket.on("update-score", ({ matchId, data }) => {
      io.to(matchId).emit("score-updated", data);
    });

  });
}
