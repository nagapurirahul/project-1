import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { socket } from "../utils/socket";
import ScoreBoard from "../components/ScoreBoard";

export default function ViewerDashboard() {

  const { id } = useParams();

  const [score, setScore] = useState({
    runs: 0,
    wickets: 0,
    overs: 0,
    balls: 0
  });

  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {

    socket.emit("joinMatch", id);

    socket.on("liveScore", (data) => {
      setScore(data);
    });

    socket.on("commentAdded", (comment) => {
      setComments(prev => [...prev, comment]);
    });

  }, [id]);

  const sendComment = () => {

    socket.emit("newComment", {
      matchId: id,
      comment: {
        user: "viewer",
        message: text
      }
    });

    setText("");
  };

  return (
    <div className="p-6 space-y-4">

      <h2 className="text-xl font-bold">Viewer Dashboard</h2>

      <ScoreBoard score={score} />

      <div className="bg-white p-4 rounded shadow">
        <div className="h-40 overflow-y-auto mb-3">
          {comments.map((c, i) => (
            <div key={i}>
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
          <button className="btn" onClick={sendComment}>Send</button>
        </div>
      </div>

    </div>
  );
}
