export default function ScorecardTable({ players }) {

  return (
    <div className="mt-6 bg-white rounded-xl shadow p-4">

      <h3 className="font-bold mb-3">Scorecard</h3>

      <table className="w-full text-sm">

        <thead>
          <tr className="border-b">
            <th>Name</th>
            <th>Runs</th>
            <th>Balls</th>
          </tr>
        </thead>

        <tbody>
          {Object.entries(players).map(([name, p]) => (
            <tr key={name} className="text-center border-b">
              <td>{name}</td>
              <td>{p.runs}</td>
              <td>{p.balls}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}
