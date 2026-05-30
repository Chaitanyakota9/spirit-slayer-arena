export default function GameOver({ score, wave, best, isNewRecord, onRestart }) {
  return (
    <div className="gameover">
      <div className="gameover-card">
        <h1>You Fell</h1>
        <p className="gameover-sub">The cave grows cold...</p>
        {isNewRecord && (
          <div className="new-record">★ NEW PERSONAL BEST ★</div>
        )}
        <div className="gameover-stats">
          <div>
            <div className="stat-label">Spirits Slain</div>
            <div className="stat-value">{score}</div>
          </div>
          <div>
            <div className="stat-label">Wave</div>
            <div className="stat-value">{wave}</div>
          </div>
          <div>
            <div className="stat-label">Best</div>
            <div className="stat-value stat-best">{best?.score ?? 0}</div>
          </div>
        </div>
        <button className="restart-btn" onClick={onRestart}>
          Rise Again (R)
        </button>
      </div>
    </div>
  );
}
