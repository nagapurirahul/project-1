import { useEffect, useState } from "react";
import axios from "axios";

export default function History() {

  const [matches, setMatches] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/matches")
      .then(r => setMatches(r.data));
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-xl mb-4">Match History</h2>

      {matches.map(m =>
        <div key={m._id} className="border p-3 mb-2 rounded">
          {m.runs}/{m.wickets} - {m.overs} overs
        </div>
      )}
    </div>
  );
}
