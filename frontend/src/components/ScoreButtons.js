export default function ScoreButtons({
  addRuns, dotBall, wide, noBall, wicket
}) {

  return (
    <div className="grid grid-cols-4 gap-3">

      {[1,2,3,4,6].map(r => (
        <button key={r} className="btn" onClick={()=>addRuns(r)}>
          +{r}
        </button>
      ))}

      <button className="btn" onClick={dotBall}>Dot</button>
      <button className="btn" onClick={wide}>Wide</button>
      <button className="btn" onClick={noBall}>No Ball</button>

      <button className="btn bg-red-500" onClick={()=>wicket("bowled")}>
        Bowled
      </button>

      <button className="btn bg-red-500" onClick={()=>wicket("runout")}>
        Run Out
      </button>

      <button className="btn bg-red-500" onClick={()=>wicket("catch")}>
        Catch Out
      </button>

    </div>
  );
}
