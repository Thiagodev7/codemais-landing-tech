"use client";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

const items = [
  "Next.js", "React", "Tailwind", "Framer Motion", "Flutter", "Node.js", "Express", "PostgreSQL", "Swagger", "Docker"
];

export default function Stack() {
  return (
    <section id="stack" className="py-24 md:py-28">
      <div className="container-tight">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <h2 className="text-3xl md:text-4xl font-black">Stack</h2>
          <p className="mt-3 text-text-soft max-w-prose">Ferramentas que usamos no dia a dia para entregar com segurança e velocidade.</p>
        </motion.div>
        <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-8 flex flex-wrap gap-3">
          {items.map((t,i)=>(
            <motion.li key={i} variants={fadeUp} className="rounded-full px-4 py-2 text-sm text-black"
              style={{background:"linear-gradient(90deg,#23384B,#1FA277)"}}>{t}</motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
