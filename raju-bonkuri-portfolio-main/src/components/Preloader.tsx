import { useEffect, useState } from "react";

export function Preloader() {
  const [gone, setGone] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setGone(true), 2400);
    const t2 = setTimeout(() => setHidden(true), 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  if (hidden) return null;
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-700"
      style={{ opacity: gone ? 0 : 1, pointerEvents: gone ? "none" : "auto" }}
    >
      <span className="welcome-animate text-xs uppercase text-muted-foreground tracking-mega font-light">
        Welcome
      </span>
    </div>
  );
}
