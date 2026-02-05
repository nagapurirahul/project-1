export default function ScoreBoard({ score }) {

  const totalOvers = score.overs + score.balls / 6;

  const runRate =
    totalOvers > 0
      ? (score.runs / totalOvers).toFixed(2)
      : 0;

  const requiredRate =
    score.target
      ? ((score.target - score.runs) / (score.maxOvers - totalOvers)).toFixed(2)
      : 0;

  return (
    <div className="bg-gradient-to-r from-indigo-700 to-purple-800 text-white p-8 rounded-2xl shadow-xl">

      <h1 className="text-6xl font-bold text-center">
        {score.runs}/{score.wickets}
      </h1>

      <p className="text-center">
        Overs {score.overs}.{score.balls}
      </p>

      <div className="grid grid-cols-2 mt-6 text-sm">

        <div>Run Rate: {runRate}</div>

        {score.target && (
          <div>Req Rate: {requiredRate}</div>
        )}

        <div>Partnership: {score.partnership}</div>
        <div>Target: {score.target || "-"}</div>

      </div>

    </div>
  );
}
