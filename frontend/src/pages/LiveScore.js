import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ScoreBoard from "../components/ScoreBoard";
import TossModal from "../components/TossModal";
import ScorecardTable from "../components/ScorecardTable";
import ScoreButtons from "../components/ScoreButtons";
import { exportPDF } from "../utils/exportPDF";
import axios from "axios";

export default function LiveScore() {
  const { id } = useParams();
  const role = localStorage.getItem("role");

  /* ================= PLAYERS ================= */

  const players = [
    "Rahul","Virat","Rohit","Gill",
    "Pant","Hardik","Jadeja","Ashwin",
    "Bumrah","Shami","Siraj"
  ];

  /* ================= STATE ================= */

  const [tossDone, setTossDone] = useState(false);

  const [score, setScore] = useState({
    runs: 0,
    wickets: 0,
    overs: 0,
    balls: 0,
    partnership: 0,
    target: 0,
    maxOvers: 20,
    inning: 1
  });

  const [striker, setStriker] = useState(players[0]);
  const [nonStriker, setNonStriker] = useState(players[1]);
  const [bowler, setBowler] = useState(players[10]);

  /* ================= PLAYER STATS ================= */

  const [playerStats, setPlayerStats] = useState(
    players.reduce((a, p) => ({
      ...a,
      [p]: {
        runs: 0,
        balls: 0,
        fours: 0,
        sixes: 0,
        outs: false,
        dots: 0
      }
    }), {})
  );

  /* ================= SAVE SCORE ================= */

  useEffect(() => {
    if (!id) return;

    localStorage.setItem("score_" + id, JSON.stringify(score));

    axios.post("http://localhost:5000/api/match/save", {
      matchId: id,
      score,
      playerStats
    }).catch(() => {});
  }, [score, playerStats, id]);

  /* ================= HELPERS ================= */

  const swapStrike = () => {
    setStriker(prev => {
      const temp = nonStriker;
      setNonStriker(prev);
      return temp;
    });
  };

  const ballComplete = () => {
    setScore(s => {
      let balls = s.balls + 1;
      let overs = s.overs;

      if (balls === 6) {
        balls = 0;
        overs++;
        swapStrike(); // auto strike change after over
      }

      return { ...s, balls, overs };
    });
  };

  const updateBatsmanRuns = (runs) => {
    setPlayerStats(prev => ({
      ...prev,
      [striker]: {
        ...prev[striker],
        runs: prev[striker].runs + runs,
        balls: prev[striker].balls + 1,
        fours: runs === 4 ? prev[striker].fours + 1 : prev[striker].fours,
        sixes: runs === 6 ? prev[striker].sixes + 1 : prev[striker].sixes
      }
    }));
  };

  /* ================= SCORING ================= */

  const addRuns = (r) => {
    updateBatsmanRuns(r);

    setScore(s => ({
      ...s,
      runs: s.runs + r,
      partnership: s.partnership + r
    }));

    ballComplete();

    if (r % 2 === 1) swapStrike();
  };

  const dotBall = () => {
    setPlayerStats(p => ({
      ...p,
      [bowler]: {
        ...p[bowler],
        dots: p[bowler].dots + 1
      }
    }));

    ballComplete();
  };

  const wide = () => {
    setScore(s => ({ ...s, runs: s.runs + 1 }));
  };

  const noBall = () => {
    setScore(s => ({ ...s, runs: s.runs + 1 }));
  };

  const wicket = (type) => {
    setScore(s => ({
      ...s,
      wickets: s.wickets + 1,
      partnership: 0
    }));

    setPlayerStats(prev => ({
      ...prev,
      [striker]: {
        ...prev[striker],
        outs: type
      }
    }));

    ballComplete();
  };

  /* ================= INNINGS ================= */

  const nextInnings = () => {
    setScore(prev => ({
      ...prev,
      inning: 2,
      target: prev.runs + 1,
      runs: 0,
      wickets: 0,
      overs: 0,
      balls: 0,
      partnership: 0
    }));
  };

  /* ================= CALCULATIONS ================= */

  const oversDecimal = score.overs + score.balls / 6;

  const runRate =
    oversDecimal > 0 ? (score.runs / oversDecimal).toFixed(2) : 0;

  const requiredRate =
    score.inning === 2
      ? (
          (score.target - score.runs) /
          ((score.maxOvers - oversDecimal) || 1)
        ).toFixed(2)
      : 0;

  /* ================= UI ================= */

  return (
    <div className="p-8 space-y-6">

      {!tossDone &&
        <TossModal onStart={() => setTossDone(true)} />
      }

      <ScoreBoard score={score} />

      {/* PLAYER INFO */}
      <div className="bg-white p-4 rounded shadow flex justify-between items-center text-sm">

        <div>🏏 Striker: <b>{striker}</b></div>

        <div>🏃 Runner: <b>{nonStriker}</b></div>

        {/* Bowler dropdown (fixes ESLint warning) */}
        {role === "host" ? (
          <div>
            🎯 Bowler:
            <select
              value={bowler}
              onChange={(e) => setBowler(e.target.value)}
              className="ml-2 border p-1 rounded"
            >
              {players.map(p => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
        ) : (
          <div>🎯 Bowler: <b>{bowler}</b></div>
        )}

        <div>RR: {runRate}</div>
        {score.inning === 2 && <div>Req RR: {requiredRate}</div>}
      </div>

      {/* HOST CONTROLS */}
      {role === "host" && (
        <>
          <ScoreButtons
            addRuns={addRuns}
            dotBall={dotBall}
            wide={wide}
            noBall={noBall}
            wicket={wicket}
          />

          <button className="btn mt-4" onClick={nextInnings}>
            Next Innings
          </button>

          <button className="btn mt-2" onClick={() => exportPDF(score)}>
            Export PDF
          </button>
        </>
      )}

      <ScorecardTable players={playerStats} />

    </div>
  );
}
