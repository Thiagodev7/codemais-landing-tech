"use client";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";
import { Smartphone, Server, Rocket, Shield, Gauge, Cpu } from "lucide-react";

const items = [
  { icon: Smartphone, title: "Interfaces & Apps", desc: "Flutter e Web modernas com microinterações e acessibilidade." },
  { icon: Server, title: "APIs & Integrações", desc: "Node.js/Express, PostgreSQL, cache e autenticação segura." },
  { icon: Rocket, title: "Landings que convertem", desc: "SEO técnico, performance e experimentos/A-B." },
  { icon: Shield, title: "Qualidade & Segurança", desc: "Testes, logs, monitoramento e boas práticas OWASP." },
  { icon: Gauge, title: "Observabilidade", desc: "Métricas de produto e engenharia para decisões rápidas." },
  { icon: Cpu, title: "DevOps", desc: "CI/CD, previews por PR e deploy previsível." },
];

export default function Features() {
  return (
    <section id="servicos" className="py-24 md:py-28">
      <div className="container-tight">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <h2 className="text-3xl md:text-4xl font-black">Serviços</h2>
          <p className="mt-3 text-text-soft max-w-prose">Entrega ponta a ponta com foco em valor, qualidade e velocidade.</p>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <motion.div key={i} variants={fadeUp} className="p-[1px] rounded-2xl border-neon tilt">
              <div className="rounded-2xl bg-surface-2 border border-white/5 p-6 hover:shadow-soft transition">
                <div className="h-10 w-10 rounded-xl grid place-items-center text-black" style={{background:"linear-gradient(90deg,#23384B,#1FA277)"}}>
                  <it.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{it.title}</h3>
                <p className="mt-2 text-text-soft text-sm">{it.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
