module.exports = (server) => {
  const io = require("socket.io")(server, {
    cors: { origin: "*" }
  });

  io.on("connection", socket => {
    socket.on("scoreUpdate", data => {
      io.emit("liveScore", data);
    });
  });
};
