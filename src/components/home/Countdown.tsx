"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown({ deadline }: { deadline: string }) {
  const [text, setText] = useState("--j : --m : --d");

  useEffect(() => {
    const target = new Date(deadline).getTime();
    const tick = () => {
      const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      const d = Math.floor(s / 86400);
      const h = Math.floor((s % 86400) / 3600);
      setText(`${d > 0 ? `${d}h ` : ""}${pad(h)}j : ${pad(Math.floor((s % 3600) / 60))}m : ${pad(s % 60)}d`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [deadline]);

  return <span className="tnum">{text}</span>;
}
