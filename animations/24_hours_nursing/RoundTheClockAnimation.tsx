"use client";

import { useEffect, useRef, useState } from "react";
import RoundTheClockScene from "./RoundTheClockScene";
import s from "./RoundTheClockAnimation.module.css";

export default function RoundTheClockAnimation() {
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
      <RoundTheClockScene />
    </div>
  );
}
