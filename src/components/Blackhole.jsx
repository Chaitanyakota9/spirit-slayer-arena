export default function Blackhole({ x, y }) {
  return (
    <div
      className="blackhole"
      style={{ transform: `translate(${x - 60}px, ${y - 60}px)` }}
    >
      <div className="blackhole-ring" />
      <div className="blackhole-core" />
      <div className="blackhole-glow" />
    </div>
  );
}
