"use client";
import { useEffect, useRef } from "react";

/** Matrix-like code rain (subtle) */
export default function CodeRain({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);
    const DPR = window.devicePixelRatio || 1;
    canvas.width = w * DPR; canvas.height = h * DPR; ctx.scale(DPR, DPR);
    const cols = Math.floor(w/16);
    const drops = Array(cols).fill(0);
    const chars = "01{}<>+=-*/&|:%$#".split("");
    let raf = 0;
    const draw = () => {
      ctx.fillStyle = "rgba(11,16,22,0.2)";
      ctx.fillRect(0,0,w,h);
      for(let i=0;i<drops.length;i++){
        const text = chars[Math.floor(Math.random()*chars.length)];
        ctx.fillStyle = Math.random()>.2 ? "#1FA277" : "#1E8D8D";
        ctx.fillText(text, i*16, drops[i]*18);
        drops[i]++;
        if(drops[i]*18>h && Math.random()>0.95){ drops[i]=0; }
      }
      raf = requestAnimationFrame(draw);
    };
    ctx.font = "14px monospace";
    raf = requestAnimationFrame(draw);
    const onResize = () => {
      w = (canvas.width = canvas.offsetWidth);
      h = (canvas.height = canvas.offsetHeight);
      canvas.width = w * DPR; canvas.height = h * DPR; ctx.scale(DPR, DPR);
    };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);

  return <canvas ref={ref} className={className} />;
}
