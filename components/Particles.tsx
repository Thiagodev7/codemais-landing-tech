"use client";
import { useEffect, useRef } from "react";

/** Lightweight particle field using Canvas */
export default function Particles({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);
    const DPR = window.devicePixelRatio || 1;
    canvas.width = w * DPR; canvas.height = h * DPR; ctx.scale(DPR, DPR);

    const COLORS = ["#1FA277","#1E8D8D","#23384B"];
    const N = Math.min(120, Math.floor((w*h)/20000));
    const pts = Array.from({length:N},()=> ({
      x: Math.random()*w,
      y: Math.random()*h,
      vx: (Math.random()*2-1)*0.25,
      vy: (Math.random()*2-1)*0.25,
      r: Math.random()*2+0.6,
      c: COLORS[Math.floor(Math.random()*COLORS.length)]
    }));

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0,0,w,h);
      // connections
      for(let i=0;i<N;i++){
        for(let j=i+1;j<N;j++){
          const a=pts[i], b=pts[j];
          const dx=a.x-b.x, dy=a.y-b.y;
          const d = Math.hypot(dx,dy);
          if(d<110){
            ctx.globalAlpha = 1 - d/110;
            ctx.strokeStyle = "rgba(31,162,119,0.25)";
            ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      // particles
      for(const p of pts){
        p.x += p.vx; p.y += p.vy;
        if(p.x<0||p.x>w) p.vx*=-1;
        if(p.y<0||p.y>h) p.vy*=-1;
        ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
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
