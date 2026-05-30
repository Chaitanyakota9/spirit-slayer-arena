export default function IntroScreen({ best, onStart }) {
  return (
    <div className="intro">
      <div className="intro-card">
        <div className="intro-eyebrow">A VIRTUAL ARENA</div>
        <h1 className="intro-title">
          SPIRIT <span>SLAYER</span>
        </h1>
        <p className="intro-tagline">
          The cave is hungry. The spirits keep coming.<br />
          Slay every wisp before the dark takes you.
        </p>

        <div className="intro-grid">
          <div className="intro-block">
            <div className="intro-label">MOVE</div>
            <div className="intro-keys">
              <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>
            </div>
          </div>
          <div className="intro-block">
            <div className="intro-label">SLASH</div>
            <div className="intro-keys">
              <kbd className="wide">SPACE</kbd>
              <span className="intro-or">or</span>
              <kbd>CLICK</kbd>
            </div>
          </div>
          <div className="intro-block">
            <div className="intro-label">RESTART</div>
            <div className="intro-keys">
              <kbd>R</kbd>
            </div>
          </div>
        </div>

        {best && best.score > 0 ? (
          <div className="intro-best">
            <span className="intro-best-label">PERSONAL BEST</span>
            <span className="intro-best-val">{best.score}</span>
            <span className="intro-best-sub">spirits slain &middot; wave {best.wave}</span>
          </div>
        ) : (
          <div className="intro-best intro-best-empty">
            No record yet — be the first to fall.
          </div>
        )}

        <button className="intro-btn" onClick={onStart}>
          ENTER THE ARENA
        </button>
        <div className="intro-hint">press <kbd className="tiny">SPACE</kbd> to begin</div>
      </div>
    </div>
  );
}
