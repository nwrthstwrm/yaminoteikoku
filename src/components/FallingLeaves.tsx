export default function FallingLeaves() {
  return (
    <div className="falling-leaves" aria-hidden="true">
      {Array.from({ length: 18 }).map((_, index) => (
        <span className="falling-leaf" key={index} />
      ))}
    </div>
  );
}