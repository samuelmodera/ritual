
"use client";

import React, { useEffect, useRef, useState } from "react";

const images = [
  "/assets/397ee5a89b879a128db20b00285a9ab55a2f114d.png",
  "/assets/2e33c9db9fff4a51dccd39906f8e24410f5ca5e5.png",
  "/assets/397ee5a89b879a128db20b00285a9ab55a2f114d.png",
  "/assets/2e33c9db9fff4a51dccd39906f8e24410f5ca5e5.png",
];

const attributes = [
  {
    title: "Anfitriones, no operadores",
    body:
      "Cada experiencia es guiada por familias que viven y resguardan su cultura día a día. No interpretan una historia: la habitan.",
    image: images[0],
    alt: "Familia en el altiplano",
  },
  {
    title: "Rituales transmitidos por generaciones",
    body:
      "Prácticas culturales, oficios y saberes que no nacieron para el turismo, sino para sostener una forma de vida.",
    image: images[1],
    alt: "Manos y cerámica tradicional",
  },
  {
    title: "Grupos pequeños, encuentros reales",
    body:
      "Sin multitudes, sin horarios industriales. El tiempo y el espacio se adaptan al ritual, no al revés.",
    image: images[2],
    alt: "Grupo pequeño en un encuentro",
  },
  {
    title: "Organización sin perder humanidad",
    body:
      "Disponibilidad clara, reservas simples y experiencias bien cuidadas, para que solo tengas que llegar y vivirla.",
    image: images[3],
    alt: "Reserva sencilla",
  },
];

export default function RitualAttributesSection() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-35% 0px -50% 0px",
      threshold: [0.25, 0.45, 0.6],
    } as IntersectionObserverInit;

    const observer = new IntersectionObserver((entries) => {
      // Find the entry with largest intersectionRatio
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0));

      if (visible.length > 0) {
        const idx = Number(
          (visible[0].target as HTMLDivElement).dataset.index || 0
        );
        setActive((prev) => (prev === idx ? prev : idx));
      }
    }, observerOptions);

    refs.current.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const onClickCard = (index: number) => {
    setActive(index);
    const el = refs.current[index];
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    }
  };

  return (
    <section
      id="atributos"
      className="bg-[var(--light,#f8f6f1)] flex flex-col items-center px-[8px] py-[192px]"
      ref={containerRef}
    >
      <div className="w-full max-w-[1142.582px] flex flex-col gap-[96px]">
        <div className="max-w-[662.234px] flex flex-col gap-[24px]">
          <p className="font-dm-sans text-[12px] text-[var(--primary,#945138)] uppercase">
            NUESTRA FORMA DE ENTENDER EL TURISMO
          </p>
          <h2 className="font-cormorant text-[32px] text-[var(--dark,#393434)]">
            No ofrecemos tours. Compartimos rituales vivos.
          </h2>
          <p className="font-dm-sans text-[16px] leading-[28px] text-[rgba(46,42,42,0.7)]">
            Ritual nace para preservar y compartir formas de vida que existen gracias a las personas que las practican. Cada experiencia es creada y guiada por familias anfitrionas, en su propio territorio, a su propio ritmo.
          </p>
        </div>

        <div className="flex items-start gap-[145px] w-full">
          {/* Left: image column (sticky on desktop) */}
          <div className="hidden md:block md:sticky md:top-[120px] w-[515px] h-[533px] rounded-[4px] overflow-hidden relative shrink-0 self-start">
            {attributes.map((item, i) => (
              <img
                key={item.title}
                src={item.image}
                alt={item.alt}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[350ms] ease-out ${
                  active === i ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  transitionDuration: reducedMotion ? "0ms" : undefined,
                }}
                aria-hidden={active !== i}
              />
            ))}
          </div>

          {/* Right: cards */}
          <div className="w-[480px] flex flex-col gap-[40px]">
            {attributes.map((attr, idx) => {
              const isActive = idx === active;
              return (
                <div
                  key={attr.title}
                  ref={(el) => { refs.current[idx] = el; }}
                  data-index={idx}
                  onClick={() => onClickCard(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
                      onClickCard(idx);
                    }
                  }}
                  aria-pressed={isActive}
                  aria-current={isActive}
                  aria-labelledby={`atributo-title-${idx}`}
                  className={`rounded-[4px] p-[24px] cursor-pointer select-none transition-transform duration-[240ms] ease-out ${
                    isActive
                      ? "bg-[var(--dark,#393434)] text-[var(--light,#ede7de)]"
                      : "bg-[var(--light,#ede7de)] text-[var(--dark,#393434)]"
                  }`}
                  style={{
                    transform: isActive ? "translateX(-6px)" : "translateX(0)",
                    transitionDuration: reducedMotion ? "0ms" : undefined,
                  }}
                >
                  <h3 id={`atributo-title-${idx}`} className={`font-cormorant text-[24px] leading-[32px]`}>
                    {attr.title}
                  </h3>
                  <p className="font-dm-sans text-[16px] leading-[28px] mt-[12px] text-[inherit]">
                    {attr.body}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Mobile: image stack at top of section */}
          <div className="md:hidden w-full flex flex-col items-center">
            <div className="w-full h-[280px] rounded-[4px] overflow-hidden mb-[24px]">
              {attributes.map((item, i) => (
                <img
                  key={item.title}
                  src={item.image}
                  alt={item.alt}
                  className={`w-full h-full object-cover transition-opacity duration-300 ease-out ${
                    active === i ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
            <div className="w-full flex flex-col gap-[16px]">
              {attributes.map((attr, idx) => (
                <div
                  key={attr.title}
                  className={`rounded-[4px] p-[16px] cursor-pointer select-none ${
                    idx === active
                      ? "bg-[var(--dark,#393434)] text-[var(--light,#ede7de)]"
                      : "bg-[var(--light,#ede7de)] text-[var(--dark,#393434)]"
                  }`}
                  onClick={() => onClickCard(idx)}
                >
                  <h3 className="font-cormorant text-[20px] leading-[28px]">
                    {attr.title}
                  </h3>
                  <p className="font-dm-sans text-[14px] leading-[20px] mt-[8px]">
                    {attr.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
