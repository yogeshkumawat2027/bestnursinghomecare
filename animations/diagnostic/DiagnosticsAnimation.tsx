"use client";

import { useEffect, useRef, useState } from "react";
import DiagnosticsScene from "./DiagnosticsScene";
import s from "./DiagnosticsAnimation.module.css";

export default function DiagnosticsAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={s.card} data-play={play}>
      <DiagnosticsScene />
    </div>
  );
}
