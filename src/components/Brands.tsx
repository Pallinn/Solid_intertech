const names = ["TSURUMI", "ShinMaywa", "KAWAMOTO", "EBARA", "LEO"];
export default function Brands() {
  return (
    <div className="marks">
      {names.map((name) => (
        <img
          src={"/brands/" + name.toLowerCase() + ".webp"}
          key={name}
          alt={name}
        />
      ))}
    </div>
  );
}
