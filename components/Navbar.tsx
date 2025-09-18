"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [elevated, setElevated] = useState(false);
  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-0 inset-x-0 z-50">
      <div className="container-tight">
        <div className={`mt-4 flex items-center justify-between rounded-2xl px-4 py-3 transition glass ${elevated ? "shadow-soft" : ""}`}>
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo-codemais.png" alt="codemais" width={140} height={40} priority />
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm text-text-soft">
            <a href="#servicos" className="hover:text-white">Serviços</a>
            <a href="#cases" className="hover:text-white">Cases</a>
            <a href="#stack" className="hover:text-white">Stack</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <a href="#contato" className="hover:text-white">Contato</a>
          </div>
          <a href="#contato" className="rounded-xl px-4 py-2 text-sm font-semibold text-black" style={{background:"linear-gradient(90deg,#23384B,#1FA277)"}}>
            Fale comigo
          </a>
        </div>
      </div>
    </nav>
  );
}
