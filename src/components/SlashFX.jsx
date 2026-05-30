export default function SlashFX({ x, y }) {
  return (
    <div
      className="slash"
      style={{ transform: `translate(${x - 90}px, ${y - 90}px)` }}
    >
      <div className="slash-arc" />
      <div className="slash-flash" />
    </div>
  );
}
