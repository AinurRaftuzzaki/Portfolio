import "./ShinyText.css";

/**
 * ShinyText component inspired by React Bits.
 * Passes an animated metallic/cyan light sheen across text.
 */
export default function ShinyText({
  text,
  disabled = false,
  speed = 4,
  className = "",
}) {
  return (
    <span
      className={`rb-shiny-text ${disabled ? "rb-shiny-disabled" : ""} ${className}`}
      style={{ animationDuration: `${speed}s` }}
    >
      {text}
    </span>
  );
}
