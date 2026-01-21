"use client";

import Image from "next/image";

const imgHeroImage = "http://localhost:3845/assets/165ee7d25aaa1ec326954f0a55ec1beae03b4687.png";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-dark" />
        <Image
          src={imgHeroImage}
          alt=""
          fill
          className="object-cover object-center opacity-40"
          priority
        />
      </div>

      {/* Content Container - Centered horizontally, positioned from top */}
      <div className="relative z-20 flex items-start justify-center py-[192px] min-h-screen">
        <div className="flex flex-col gap-[40px] items-start w-full max-w-[748px] px-0">
          {/* Text Container */}
          <div className="flex flex-col gap-[16px] items-start">
            {/* Eyebrow */}
            <p className="font-dm-sans text-[12px] text-light-70 uppercase leading-normal not-italic">
              EXPERIENCIAS CULTURALES VIVAS EN CHILE
            </p>

            {/* Headline and Subcopy Container */}
            <div className="flex flex-col gap-[40px] items-start">
              {/* Headline */}
              <h1 className="font-cormorant text-[64px] text-light lowercase leading-normal not-italic max-w-[716px]">
                Rituales que se viven, compartidos desde adentro
              </h1>

              {/* Subcopy */}
              <p className="font-dm-sans text-[24px] text-light-70 leading-normal not-italic">
                Vive experiencias culturales guiadas por familias anfitrionas,
                <br aria-hidden="true" />
                participando de prácticas reales y compartiendo su forma de vida.
              </p>
            </div>
          </div>

          {/* CTAs Container */}
          <div className="flex gap-[16px] items-center">
            <a
              href="#experiencias"
              className="bg-primary text-light px-[24px] py-[16px] rounded-[4px] font-dm-sans text-[14px] leading-normal not-italic whitespace-nowrap transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-dark"
              aria-label="Descubrir experiencias culturales"
            >
              Descubrir experiencias
            </a>
            <a
              href="#como-funciona"
              className="bg-transparent border border-light text-light px-[24px] py-[16px] rounded-[4px] font-dm-sans text-[14px] leading-normal not-italic whitespace-nowrap transition-colors hover:bg-light/10 focus:outline-none focus:ring-2 focus:ring-light focus:ring-offset-2 focus:ring-offset-dark"
              aria-label="Conocer cómo funciona Ritual"
            >
              Como funciona
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

