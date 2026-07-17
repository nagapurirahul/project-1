import { useState, useEffect } from "react";
import ScoreBoard from "../components/ScoreBoard";
import ScoreButtons from "../components/ScoreButtons";
import ScorecardTable from "../components/ScorecardTable";

/* ================= TEAMS ================= */

const TEAM_A = ["Rahul", "Virat", "Rohit", "Gill", "Pant", "Hardik"];
const TEAM_B = ["Jadeja", "Ashwin", "Bumrah", "Shami", "Siraj", "Ishant"];

const createStats = (players) => {
  const obj = {};
  players.forEach((p) => {
    obj[p] = {
      runs: 0,
      balls: 0,
      out: false,
      ballsBowled: 0,
      runsGiven: 0,
      wicketsTaken: 0,
      wides: 0,
      noBalls: 0,
    };
  });
  return obj;
};

export default function LiveScore() {

  const role = localStorage.getItem("role") || "host";
  const totalOvers = 5;

  const [inning, setInning] = useState(1);
  const [battingTeam, setBattingTeam] = useState("A");

  const [score, setScore] = useState({
    runs: 0,
    wickets: 0,
    overs: 0,
    balls: 0,
    target: 0,
  });

  const [players, setPlayers] = useState({
    ...createStats(TEAM_A),
    ...createStats(TEAM_B),
  });

  const [striker, setStriker] = useState(TEAM_A[0]);
  const [nonStriker, setNonStriker] = useState(TEAM_A[1]);
  const [bowler, setBowler] = useState(TEAM_B[0]);

  const [waitingForBatsman, setWaitingForBatsman] = useState(false);
  const [waitingForBowler, setWaitingForBowler] = useState(false);

  const [runoutMode, setRunoutMode] = useState(false);
  const [runoutWho, setRunoutWho] = useState("");

  const [winner, setWinner] = useState("");
  const [matchFinished, setMatchFinished] = useState(false);

  const currentBatting = battingTeam === "A" ? TEAM_A : TEAM_B;
  const currentBowling = battingTeam === "A" ? TEAM_B : TEAM_A;

  const canScore = () =>
    role === "host" &&
    !matchFinished &&
    !waitingForBatsman &&
    !waitingForBowler &&
    !runoutMode;

  /* ================= BALL COMPLETE ================= */

  const completeBall = () => {

    setScore((prev) => {

      let balls = prev.balls + 1;
      let overs = prev.overs;

      if (balls === 6) {
        balls = 0;
        overs += 1;

        setWaitingForBowler(true);

        // rotate strike end of over
        setStriker((old) => {
          const temp = nonStriker;
          setNonStriker(old);
          return temp;
        });
      }

      return { ...prev, balls, overs };
    });

    setPlayers((prev) => ({
      ...prev,
      [bowler]: {
        ...prev[bowler],
        ballsBowled: prev[bowler].ballsBowled + 1,
      },
    }));
  };

  /* ================= RUNS ================= */

  const addRuns = (runs) => {
    if (!canScore()) return;

    setScore((prev) => ({ ...prev, runs: prev.runs + runs }));

    setPlayers((prev) => ({
      ...prev,
      [striker]: {
        ...prev[striker],
        runs: prev[striker].runs + runs,
        balls: prev[striker].balls + 1,
      },
      [bowler]: {
        ...prev[bowler],
        runsGiven: prev[bowler].runsGiven + runs,
      },
    }));

    if (runs % 2 === 1) {
      setStriker((old) => {
        const temp = nonStriker;
        setNonStriker(old);
        return temp;
      });
    }

    completeBall();
  };

  const dotBall = () => {
    if (!canScore()) return;

    setPlayers((prev) => ({
      ...prev,
      [striker]: {
        ...prev[striker],
        balls: prev[striker].balls + 1,
      },
    }));

    completeBall();
  };

  const wide = () => {
    if (!canScore()) return;

    setScore((prev) => ({ ...prev, runs: prev.runs + 1 }));

    setPlayers((prev) => ({
      ...prev,
      [bowler]: {
        ...prev[bowler],
        runsGiven: prev[bowler].runsGiven + 1,
        wides: prev[bowler].wides + 1,
      },
    }));
  };

  const noBall = () => {
    if (!canScore()) return;

    setScore((prev) => ({ ...prev, runs: prev.runs + 1 }));

    setPlayers((prev) => ({
      ...prev,
      [bowler]: {
        ...prev[bowler],
        runsGiven: prev[bowler].runsGiven + 1,
        noBalls: prev[bowler].noBalls + 1,
      },
    }));
  };

  /* ================= WICKET ================= */

  const wicket = () => {
    if (!canScore()) return;

    setScore((prev) => ({ ...prev, wickets: prev.wickets + 1 }));

    setPlayers((prev) => ({
      ...prev,
      [striker]: { ...prev[striker], out: true },
      [bowler]: {
        ...prev[bowler],
        wicketsTaken: prev[bowler].wicketsTaken + 1,
      },
    }));

    setWaitingForBatsman(true);
    completeBall();
  };

  /* ================= RUNOUT ================= */

  const runout = () => {
    if (!canScore()) return;
    setRunoutMode(true);
  };

  const confirmRunout = (who, newPlayer) => {

    const outPlayer = who === "nonStriker" ? nonStriker : striker;

    setScore((prev) => ({ ...prev, wickets: prev.wickets + 1 }));

    setPlayers((prev) => ({
      ...prev,
      [outPlayer]: { ...prev[outPlayer], out: true },
    }));

    if (who === "nonStriker") setNonStriker(newPlayer);
    else setStriker(newPlayer);

    setRunoutMode(false);
    completeBall();
  };

  /* ================= SELECTORS ================= */

  const selectNewBatsman = (player) => {
    setStriker(player);
    setWaitingForBatsman(false);
  };

  const changeBowler = (player) => {
    setBowler(player);
    setWaitingForBowler(false);
  };

  /* ================= INNINGS LOGIC ================= */

  useEffect(() => {

    if (
      (score.overs === totalOvers && score.balls === 0) ||
      score.wickets === currentBatting.length
    ) {

      if (inning === 1) {

        const target = score.runs + 1;

        setScore({
          runs: 0,
          wickets: 0,
          overs: 0,
          balls: 0,
          target,
        });

        setInning(2);
        setBattingTeam((prev) => (prev === "A" ? "B" : "A"));

        const newBatting = battingTeam === "A" ? TEAM_B : TEAM_A;
        const newBowling = battingTeam === "A" ? TEAM_A : TEAM_B;

        setStriker(newBatting[0]);
        setNonStriker(newBatting[1]);
        setBowler(newBowling[0]);

      } else {

        if (score.runs >= score.target)
          setWinner(`${battingTeam === "A" ? "Team A" : "Team B"} Wins`);
        else
          setWinner(`${battingTeam === "A" ? "Team B" : "Team A"} Wins`);

        setMatchFinished(true);
      }
    }

  }, [score, inning, battingTeam, currentBatting.length]);

  /* ================= UI ================= */

  return (
    <div className="p-6 space-y-6">

      <ScoreBoard score={score} />

      {role === "host" && !matchFinished && (
        <ScoreButtons
          addRuns={addRuns}
          dotBall={dotBall}
          wicket={wicket}
          wide={wide}
          noBall={noBall}
          runout={runout}
        />
      )}

      {/* Batsman Popup */}
      {waitingForBatsman && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded w-96">
            <h2>Select New Batsman</h2>
            {currentBatting
              .filter((p) => !players[p].out && p !== nonStriker)
              .map((p) => (
                <button
                  key={p}
                  onClick={() => selectNewBatsman(p)}
                  className="block w-full bg-blue-500 text-white p-2 mb-2 rounded"
                >
                  {p}
                </button>
              ))}
          </div>
        </div>
      )}

      {/* Bowler Popup */}
      {waitingForBowler && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded w-96">
            <h2>Select New Bowler</h2>
            {currentBowling.map((p) => (
              <button
                key={p}
                onClick={() => changeBowler(p)}
                className="block w-full bg-purple-500 text-white p-2 mb-2 rounded"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Runout Popup */}
      {runoutMode && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded w-96 space-y-3">
            <h2>Who is Run Out?</h2>

            <button
              onClick={() => setRunoutWho("striker")}
              className="block w-full bg-red-500 text-white p-2 rounded"
            >
              {striker}
            </button>

            <button
              onClick={() => setRunoutWho("nonStriker")}
              className="block w-full bg-red-500 text-white p-2 rounded"
            >
              {nonStriker}
            </button>

            {runoutWho &&
              currentBatting
                .filter((p) => !players[p].out && p !== striker && p !== nonStriker)
                .map((p) => (
                  <button
                    key={p}
                    onClick={() => confirmRunout(runoutWho, p)}
                    className="block w-full bg-green-500 text-white p-2 rounded"
                  >
                    {p}
                  </button>
                ))}
          </div>
        </div>
      )}

      {matchFinished && (
        <div className="bg-green-200 p-4 text-center font-bold text-lg rounded">
          {winner}
        </div>
      )}

      <ScorecardTable players={players} />
    </div>
  );
}
