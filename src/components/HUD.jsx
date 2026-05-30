export default function HUD({ score, hp, maxHp, wave }) {
  const pct = Math.max(0, (hp / maxHp) * 100);
  return (
    <div className="hud">
      <div className="hud-pill score-pill">
        <span className="hud-label">SCORE</span>
        <span className="hud-value">{score}</span>
      </div>
      <div className="hud-pill wave-pill">
        <span className="hud-label">WAVE</span>
        <span className="hud-value">{wave}</span>
      </div>
      <div className="hud-pill hp-pill">
        <span className="hud-label">HP</span>
        <div className="hp-bar">
          <div
            className="hp-fill"
            style={{
              width: `${pct}%`,
              background:
                pct > 50
                  ? 'linear-gradient(90deg,#3ad28a,#1e9f5e)'
                  : pct > 25
                  ? 'linear-gradient(90deg,#f0b73e,#d68a16)'
                  : 'linear-gradient(90deg,#ff4d4d,#a01818)',
            }}
          />
        </div>
        <span className="hud-value">{Math.max(0, Math.ceil(hp))}</span>
      </div>
    </div>
  );
}
