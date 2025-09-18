"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const Schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(8)
});
type FormData = z.infer<typeof Schema>;

export default function CTA() {
  const { register, handleSubmit, formState:{errors,isSubmitting,isSubmitSuccessful} } = useForm<FormData>({
    resolver: zodResolver(Schema)
  });

  const onSubmit = (data: FormData) => {
    // fallback: open mailto with form content
    const body = encodeURIComponent(`Nome: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
    window.location.href = `mailto:contato@codemais.com?subject=Novo projeto — codemais&body=${body}`;
  };

  return (
    <section id="contato" className="py-24 md:py-28">
      <div className="container-tight">
        <div className="rounded-3xl p-[1px] border-neon">
          <div className="rounded-3xl glass p-10 shadow-soft">
            <h2 className="text-3xl md:text-4xl font-black">Vamos construir algo incrível?</h2>
            <p className="mt-3 text-text-soft max-w-prose">Conte seu objetivo e receba um plano simples para começar.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-3 md:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-sm text-text-soft">Nome</span>
                <input {...register("name")} className="rounded-xl bg-surface-2 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-primary" placeholder="Seu nome" />
                {errors.name && <span className="text-xs text-red-400">{errors.name.message}</span>}
              </label>
              <label className="grid gap-2">
                <span className="text-sm text-text-soft">E-mail</span>
                <input {...register("email")} className="rounded-xl bg-surface-2 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-primary" placeholder="voce@empresa.com" />
                {errors.email && <span className="text-xs text-red-400">{errors.email.message}</span>}
              </label>
              <label className="md:col-span-2 grid gap-2">
                <span className="text-sm text-text-soft">Mensagem</span>
                <textarea rows={5} {...register("message")} className="rounded-xl bg-surface-2 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-primary" placeholder="Conte o contexto e objetivo..." />
                {errors.message && <span className="text-xs text-red-400">{errors.message.message}</span>}
              </label>
              <div className="md:col-span-2">
                <button disabled={isSubmitting} className="w-full rounded-2xl px-5 py-3 font-semibold text-black disabled:opacity-60" style={{background:"linear-gradient(90deg,#23384B,#1FA277)"}}>
                  {isSubmitSuccessful ? "Enviado!" : "Solicitar diagnóstico"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
