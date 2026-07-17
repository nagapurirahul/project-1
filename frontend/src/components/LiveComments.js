import { useState, useEffect } from "react";
import { socket } from "../utils/socket";

export default function LiveComments({ matchId, role }) {

  const [text, setText] = useState("");
  const [comments, setComments] = useState([]);

  useEffect(() => {
    socket.on("commentAdded", (comment) => {
      setComments(prev => [...prev, comment]);
    });

    return () => {
      socket.off("commentAdded");
    };
  }, []);

  const sendComment = () => {

    const comment = {
      user: role,
      message: text,
      time: new Date()
    };

    socket.emit("newComment", { matchId, comment });
    setText("");
  };

  return (
    <div className="bg-white p-4 rounded mt-6 shadow">

      <h3 className="font-bold mb-3">Live Comments</h3>

      <div className="h-40 overflow-y-auto border p-2 mb-3">
        {comments.map((c, i) => (
          <div key={i} className="text-sm mb-1">
            <b>{c.user}:</b> {c.message}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          className="input flex-1"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn" onClick={sendComment}>
          Send
        </button>
      </div>

    </div>
  );
}
