import { useParams } from "react-router-dom";
import ScoreBoard from "../components/ScoreBoard";

export default function PublicScore() {

  const { id } = useParams();

  const score = JSON.parse(localStorage.getItem("score_"+id)) || {
    runs:0,wickets:0,overs:0,balls:0
  };

  return (
    <div className="p-10">

      <h2 className="text-xl mb-4">
        Live Match #{id}
      </h2>

      <ScoreBoard score={score} />

    </div>
  );
}
