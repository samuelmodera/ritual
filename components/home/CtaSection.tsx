"use client";

import React from "react";
import Image from "next/image";

const bgImage = "/assets/2e33c9db9fff4a51dccd39906f8e24410f5ca5e5.png";

export default function CtaSection() {
  return (
    <section className="relative overflow-hidden rounded-[4px] bg-[var(--dark,#393434)]">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <Image src={bgImage} alt="" fill className="object-cover object-center opacity-70" />
      </div>

      <div className="relative max-w-[1142px] mx-auto py-24 md:py-[160px] text-center z-10 px-6">
        <h2 className="font-cormorant text-3xl md:text-[64px] text-[rgba(248,246,241,0.9)] leading-[1]">Vive un ritual.</h2>
        <h2 className="font-cormorant text-3xl md:text-[64px] text-[rgba(248,246,241,0.9)] leading-[1] mt-3">No un tour.</h2>

        <a
          href="#experiencias"
          className="inline-flex items-center mt-8 border-b border-b-[var(--sand,#ede7de)] pb-1 mx-auto text-[var(--sand,#ede7de)] focus:outline-none focus:ring-2 focus:ring-[var(--sand,#ede7de)] focus:ring-offset-2 focus:ring-offset-dark transition-opacity hover:opacity-90 rounded"
          aria-label="Explorar experiencias"
        >
          <span className="font-dm-sans text-[16px]">Explorar experiencias</span>
          <svg className="ml-3 w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}
