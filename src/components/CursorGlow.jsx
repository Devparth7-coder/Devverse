import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: -120, y: -120 });

  useEffect(() => {
    const move = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div
      className="cursor-glow pointer-events-none fixed z-[90] hidden h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
      style={{ left: position.x, top: position.y }}
    />
  );
}
