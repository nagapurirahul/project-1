import { useEffect, useState } from "react";
import TournamentBracket from "../components/TournamentBracket";
import { getMatches } from "../services/matchService";

export default function HostDashboard() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    async function fetchMatches() {
      const data = await getMatches();
      setMatches(data);
    }
    fetchMatches();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Tournament Matches</h2>
      <TournamentBracket tournament={{ name: "Cricket Cup", matches }} />
    </div>
  );
}
