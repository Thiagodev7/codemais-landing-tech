"use client";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

const faqs = [
  { q: "Quanto tempo leva para lançar?", a: "Um MVP de landing fica pronto em 1–2 semanas. Apps e sistemas variam conforme escopo; trabalhamos com sprints e entregas incrementais." },
  { q: "Vocês cuidam do deploy?", a: "Sim. Montamos pipelines, ambiente de preview por PR e monitoramento. Entregamos com documentação." },
  { q: "Como é o acompanhamento?", a: "Roadmap claro, check-ins semanais e métricas de engenharia/produto para guiar decisões." },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-28 bg-surface-2/40">
      <div className="container-tight">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <h2 className="text-3xl md:text-4xl font-black">FAQ</h2>
          <p className="mt-3 text-text-soft max-w-prose">Dúvidas mais comuns sobre processo, prazos e operação.</p>
        </motion.div>
        <div className="mt-8 space-y-4">
          {faqs.map((f,i)=>(
            <motion.details key={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="rounded-2xl bg-surface-2 border border-white/5 p-5">
              <summary className="cursor-pointer font-semibold">{f.q}</summary>
              <p className="mt-2 text-text-soft">{f.a}</p>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  );
}
