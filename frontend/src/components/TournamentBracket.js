export default function TournamentBracket({ tournament }) {
  return (
    <div className="p-4">
      <h3 className="text-xl font-bold mb-4">{tournament.name}</h3>
      <div className="grid grid-cols-2 gap-6">
        {tournament.matches.map(match => (
          <div key={match._id} className="border p-4 rounded shadow">
            <p>{match.teamA.name} vs {match.teamB.name}</p>
            <p>Status: {match.status}</p>
            {match.winner && <p>Winner: {match.winner.name}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
