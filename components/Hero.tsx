"use client";
import { motion } from "framer-motion";
import Particles from "@/components/Particles";
import CodeRain from "@/components/CodeRain";
import { fadeUp, stagger, zoomIn } from "@/lib/animations";

export default function Hero() {
  return (
    <header className="relative pt-40 pb-24 overflow-hidden">
      {/* animated backgrounds */}
      <div className="absolute inset-0 -z-10">
        <Particles className="absolute inset-0 opacity-70" />
        <CodeRain className="absolute inset-0 opacity-25" />
      </div>

      <div className="container-tight">
        <div className="grid items-center gap-10 md:grid-cols-12">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.7 }} className="md:col-span-8">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs text-text-soft border border-white/10">
              <span className="h-2 w-2 rounded-full" style={{background:"#1FA277"}}/>
              Engenharia de software orientada a resultado
            </motion.div>
            <motion.h1 variants={fadeUp} className="mt-4 text-4xl/tight md:text-6xl/tight font-black">
              Construímos produtos <span className="gradient-text">tecnológicos</span> com animações e performance
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-4 text-lg text-text-soft max-w-prose">
              Sites e apps modernos usando Next.js, Flutter, APIs escaláveis e métricas. Design sistemático,
              DX afiada e deploy confiável — do discovery ao go‑live.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#contato" className="rounded-2xl px-5 py-3 font-semibold text-black" style={{background:"linear-gradient(90deg,#23384B,#1FA277)"}}>
                Começar um projeto
              </a>
              <a href="#servicos" className="rounded-2xl px-5 py-3 font-semibold border border-white/10 text-text-soft hover:text-white transition">
                Ver serviços
              </a>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-10 grid grid-cols-3 gap-6 max-w-xl text-center">
              <div><div className="text-3xl font-extrabold">+50</div><div className="text-text-soft text-xs">telas/UI</div></div>
              <div><div className="text-3xl font-extrabold">99,9%</div><div className="text-text-soft text-xs">uptime</div></div>
              <div><div className="text-3xl font-extrabold">&lt;200ms</div><div className="text-text-soft text-xs">TTFB</div></div>
            </motion.div>
          </motion.div>
          <motion.div variants={zoomIn} className="md:col-span-4 justify-self-center">
            <div className="w-[300px] h-[300px] rounded-full border-neon animate-float shadow-glow" />
          </motion.div>
        </div>
      </div>
    </header>
  );
}
