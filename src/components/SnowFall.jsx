
import "../style/components/snowfall.css";


const isMobile =
  typeof window !== "undefined" &&
  window.innerWidth < 768;

const SNOW_COUNT = isMobile ? 24 : 60;

// Random values are generated outside the component render.
const SNOWFLAKES = Array.from(
  { length: SNOW_COUNT },
  (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: Math.random() * 4 + 3,
    duration: Math.random() * 12 + 10,
    delay: Math.random() * -22,
    opacity: Math.random() * 0.35 + 0.55,
    drift: Math.random() * 120 - 60,
    blur: Math.random() * 0.8,
  })
);

export default function Snowfall() {
  return (
    <div
      className="ny-snowfall"
      aria-hidden="true"
    >
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="ny-snowflake"
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            filter: `blur(${flake.blur}px)`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            "--snow-drift": `${flake.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
