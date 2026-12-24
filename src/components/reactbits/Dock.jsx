import { useState } from "react";
import "./Dock.css";

/**
 * Floating Dock navigation inspired by React Bits Dock.
 * Provides smooth scale magnification on hover and active section indicators.
 */
export default function Dock({ items = [], activeId = "hero" }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const getScale = (index) => {
    if (hoveredIndex === null) return 1;
    const distance = Math.abs(hoveredIndex - index);
    if (distance === 0) return 1.32;
    if (distance === 1) return 1.14;
    return 1;
  };

  return (
    <nav className="rb-dock-wrapper" aria-label="Floating navigation">
      <div className="rb-dock">
        {items.map((item, idx) => {
          const isActive = activeId === item.id;
          const scale = getScale(idx);
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rb-dock-item ${isActive ? "active" : ""}`}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                transform: `scale(${scale}) translateY(${scale > 1 ? -(scale - 1) * 18 : 0}px)`,
              }}
              aria-label={item.label}
            >
              <span className="rb-dock-tooltip">{item.label}</span>
              <span className="rb-dock-icon">{item.icon}</span>
              {isActive && <span className="rb-dock-dot" />}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
