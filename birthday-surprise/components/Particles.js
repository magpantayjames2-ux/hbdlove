// Deterministic "random" so server and browser render the same markup.
const rand = (i, s) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 1000) / 1000;
};

export default function Particles({ hearts = 14, sparkles = 28 }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {Array.from({ length: hearts }, (_, i) => (
        <span
          key={`h${i}`}
          className="float-up absolute -bottom-10"
          style={{
            left: `${rand(i, 1) * 100}%`,
            fontSize: `${12 + rand(i, 2) * 20}px`,
            color: ["#ff6eb4", "#ffd6a5", "#ffffff"][i % 3],
            animationDuration: `${9 + rand(i, 3) * 10}s`,
            animationDelay: `${-rand(i, 4) * 18}s`,
          }}
        >
          ♥
        </span>
      ))}
      {Array.from({ length: sparkles }, (_, i) => (
        <span
          key={`s${i}`}
          className="twinkle absolute rounded-full bg-white"
          style={{
            left: `${rand(i, 5) * 100}%`,
            top: `${rand(i, 6) * 100}%`,
            width: `${2 + rand(i, 7) * 4}px`,
            height: `${2 + rand(i, 7) * 4}px`,
            boxShadow: "0 0 10px 2px rgb(255 255 255 / 0.7)",
            animationDuration: `${2 + rand(i, 8) * 4}s`,
            animationDelay: `${-rand(i, 9) * 5}s`,
          }}
        />
      ))}
    </div>
  );
}
