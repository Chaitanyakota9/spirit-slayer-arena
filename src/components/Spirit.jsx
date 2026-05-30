export default function Spirit({ x, y, src, spawning, dying }) {
  return (
    <div
      className={`spirit ${spawning ? 'spawning' : ''} ${dying ? 'dying' : ''}`}
      style={{ transform: `translate(${x - 28}px, ${y - 36}px)` }}
    >
      {src && <img src={src} alt="" className="spirit-sprite" draggable={false} />}
    </div>
  );
}
