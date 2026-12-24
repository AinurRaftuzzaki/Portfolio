import { useEffect, useRef, useState } from "react";

/**
 * BlurText reveal animation inspired by React Bits.
 * Words animate from blurred/offset state to crisp focus when scrolled into view.
 */
export default function BlurText({
  text = "",
  delay = 70,
  direction = "top",
  className = "",
  as = "p",
}) {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");
  const yOffset = direction === "top" ? -16 : 16;
  const sharedStyle = { display: "flex", flexWrap: "wrap", gap: "0.28em" };

  const content = words.map((word, index) => (
    <span
      key={`${word}-${index}`}
      style={{
        display: "inline-block",
        filter: inView ? "blur(0px)" : "blur(10px)",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0px)" : `translateY(${yOffset}px)`,
        transition: `filter 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${index * delay}ms, opacity 0.65s ease ${index * delay}ms, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${index * delay}ms`,
        willChange: "transform, filter, opacity",
      }}
    >
      {word}
    </span>
  ));

  if (as === "h1") {
    return (
      <h1 ref={ref} className={className} style={sharedStyle}>
        {content}
      </h1>
    );
  }

  if (as === "h2") {
    return (
      <h2 ref={ref} className={className} style={sharedStyle}>
        {content}
      </h2>
    );
  }

  return (
    <p ref={ref} className={className} style={sharedStyle}>
      {content}
    </p>
  );
}
