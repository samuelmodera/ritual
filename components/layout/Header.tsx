"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="bg-light sticky top-0 z-50 flex items-center justify-between px-[72px] py-[24px] w-full h-[77px]">
      {/* Logo */}
      <Link 
        href="/" 
        className="font-cormorant text-[24px] text-primary leading-normal not-italic whitespace-nowrap"
        aria-label="Ritual - Ir al inicio"
      >
        RITUAL
      </Link>

      {/* Navbar */}
      <nav className="flex gap-[32px] items-center" aria-label="Navegación principal">
        <Link 
          href="#inicio" 
          className="font-dm-sans text-[16px] text-dark-text leading-normal not-italic whitespace-nowrap hover:opacity-70 transition-opacity"
        >
          Inicio
        </Link>
        <Link 
          href="#experiencias" 
          className="font-dm-sans text-[16px] text-dark-text leading-normal not-italic whitespace-nowrap hover:opacity-70 transition-opacity"
        >
          Experiencias
        </Link>
        <Link 
          href="#anfitriones" 
          className="font-dm-sans text-[16px] text-dark-text leading-normal not-italic whitespace-nowrap hover:opacity-70 transition-opacity"
        >
          Anfitriones
        </Link>
        <Link 
          href="#agencias" 
          className="font-dm-sans text-[16px] text-dark-text leading-normal not-italic whitespace-nowrap hover:opacity-70 transition-opacity"
        >
          Agencias
        </Link>
        <Link 
          href="#sobre-ritual" 
          className="font-dm-sans text-[16px] text-dark-text leading-normal not-italic whitespace-nowrap hover:opacity-70 transition-opacity"
        >
          Sobre Ritual
        </Link>

        {/* Botón que aparece al hacer scroll */}
        {scrolled && (
          <Link
            href="#experiencias"
            className="inline-flex items-center px-[14px] py-[8px] bg-[var(--primary,#945138)] text-white rounded-[6px] text-[14px] font-dm-sans hover:opacity-90 transition-all duration-200"
            aria-label="Descubrir experiencias"
          >
            Descubrir experiencias
          </Link>
        )}
      </nav>
    </header>
  );
}

