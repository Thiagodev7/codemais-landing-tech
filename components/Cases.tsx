"use client";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

const cases = [
  { title: "E-commerce headless", desc: "Next.js + APIs escaláveis, pagespeed 98/100 e conversão +27%." },
  { title: "App de serviços", desc: "Flutter + pagamentos e push; crash-free 99,9%." },
  { title: "Dashboard de dados", desc: "Charts reativos e filtros avançados com latência <250ms." },
];

export default function Cases() {
  return (
    <section id="cases" className="py-24 md:py-28 bg-surface-2/40">
      <div className="container-tight">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <h2 className="text-3xl md:text-4xl font-black">Cases</h2>
          <p className="mt-3 text-text-soft max-w-prose">Alguns projetos e resultados práticos alcançados.</p>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-10 grid gap-6 md:grid-cols-3">
          {cases.map((c,i)=>(
            <motion.article key={i} variants={fadeUp} className="rounded-2xl bg-surface-2 border border-white/5 p-6 hover:shadow-soft transition">
              <div className="h-24 rounded-xl mb-4 bg-gradient-to-r from-brand-secondary to-brand-primary opacity-60" />
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-text-soft text-sm">{c.desc}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
