export default function Player({ x, y, hp, src, flashing }) {
  const lowHp = hp <= 30;
  return (
    <div
      className={`player ${flashing ? 'hit' : ''} ${lowHp ? 'lowhp' : ''}`}
      style={{ transform: `translate(${x - 32}px, ${y - 40}px)` }}
    >
      {src && <img src={src} alt="" className="player-sprite" draggable={false} />}
      <div className="player-shadow" />
    </div>
  );
}
