import { useEffect, useRef } from "react";

/**
 * Interactive DotGrid background inspired by React Bits.
 * Dots react smoothly to cursor proximity and click ripples.
 */
export default function DotGrid({
  dotSize = 2,
  gap = 28,
  baseColor = "rgba(148, 163, 184, 0.22)",
  activeColor = "#22d3ee",
  proximity = 140,
  className = "",
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animationId;
    let width = 0;
    let height = 0;
    let dots = [];
    const mouse = { x: -9999, y: -9999 };
    const ripples = [];

    const buildGrid = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      const offsetX = (width - (cols - 1) * gap) / 2;
      const offsetY = (height - (rows - 1) * gap) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * gap;
          const y = offsetY + r * gap;
          dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
        }
      }
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const handleClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 0,
        alpha: 1,
      });
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].radius += 6;
        ripples[i].alpha *= 0.96;
        if (ripples[i].alpha < 0.03) {
          ripples.splice(i, 1);
        }
      }

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        const dx = dot.ox - mouse.x;
        const dy = dot.oy - mouse.y;
        const dist = Math.hypot(dx, dy);

        let targetX = dot.ox;
        let targetY = dot.oy;
        let activeRatio = 0;

        if (dist < proximity && dist > 0.001) {
          const force = (1 - dist / proximity) * 14;
          targetX += (dx / dist) * force;
          targetY += (dy / dist) * force;
          activeRatio = 1 - dist / proximity;
        }

        for (let r = 0; r < ripples.length; r++) {
          const rp = ripples[r];
          const rdx = dot.ox - rp.x;
          const rdy = dot.oy - rp.y;
          const rDist = Math.hypot(rdx, rdy);
          const band = Math.abs(rDist - rp.radius);
          if (band < 36 && rDist > 0.001) {
            const push = (1 - band / 36) * 12 * rp.alpha;
            targetX += (rdx / rDist) * push;
            targetY += (rdy / rDist) * push;
            activeRatio = Math.max(activeRatio, (1 - band / 36) * rp.alpha);
          }
        }

        dot.vx = (dot.vx + (targetX - dot.x) * 0.18) * 0.78;
        dot.vy = (dot.vy + (targetY - dot.y) * 0.18) * 0.78;
        dot.x += dot.vx;
        dot.y += dot.vy;

        ctx.beginPath();
        const radius = dotSize + activeRatio * 1.6;
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        if (activeRatio > 0.05) {
          ctx.fillStyle = activeColor;
          ctx.globalAlpha = 0.25 + activeRatio * 0.75;
        } else {
          ctx.fillStyle = baseColor;
          ctx.globalAlpha = 1;
        }
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      animationId = requestAnimationFrame(render);
    };

    buildGrid();
    render();

    window.addEventListener("resize", buildGrid);
    window.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("click", handleClick);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", buildGrid);
      window.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("click", handleClick);
    };
  }, [dotSize, gap, baseColor, activeColor, proximity]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}
