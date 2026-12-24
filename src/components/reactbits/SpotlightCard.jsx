import { useRef } from "react";
import "./SpotlightCard.css";

/**
 * SpotlightCard component inspired by React Bits.
 * Tracks cursor position to project a subtle radial spotlight across card surface and border.
 */
export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(34, 211, 238, 0.16)",
  ...props
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    card.style.setProperty("--spotlight-color", spotlightColor);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`rb-spotlight-card ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
