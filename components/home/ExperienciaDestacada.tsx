"use client";

import Image from "next/image";

const imgAncestral21 = "http://localhost:3845/assets/708dfabd99b856550f1a8dc73f93702518f49394.png";
const imgVector = "http://localhost:3845/assets/e376f8b8b41703ec92f7a034c75e1d427e8adab5.svg";

function ArrowRightIcon() {
  return (
    <div className="relative w-5 h-5">
      <img 
        alt="" 
        src={imgVector} 
        className="block max-w-none size-full rotate-180"
      />
    </div>
  );
}

export default function ExperienciaDestacada() {
  return (
    <section className="bg-light flex gap-[96px] items-center justify-center pb-[96px] pt-[192px] px-0">
      {/* Imagen */}
      <div className="flex items-center justify-center relative shrink-0">
        <div className="h-[677.11px] relative rounded-[4px] w-[482.375px]">
          <Image
            src={imgAncestral21}
            alt="Experiencia cultural ancestral"
            fill
            className="object-cover object-center rounded-[4px]"
          />
        </div>
      </div>

      {/* Contenido */}
      <div className="flex flex-col gap-[40px] items-start relative shrink-0 w-[469.5px]">
        {/* Header con eyebrow y título */}
        <div className="flex flex-col gap-[40px] items-start w-full">
          <div className="flex flex-col items-start w-[458.445px]">
            <div className="flex flex-col gap-[16px] items-start leading-normal not-italic w-full">
              {/* Eyebrow */}
              <p className="font-dm-sans h-[18px] text-[12px] text-primary uppercase w-full">
                experiencia destacada
              </p>
              {/* Título */}
              <h2 className="font-cormorant text-[32px] text-dark-text w-full">
                Una experiencia para vivir con todos los sentidos
              </h2>
            </div>
          </div>

          {/* Descripciones */}
          <div className="flex flex-col gap-[24px] items-start justify-center text-[rgba(57,52,52,0.7)] w-full">
            {/* Descripción 1 */}
            <p className="font-dm-sans leading-[28px] not-italic text-[16px] w-[443px]">
              Sumérgete en una experiencia cultural que va más allá del turismo: comparte el día a día con una familia Lickanantay en San Pedro de Atacama, revive saberes ancestrales como la alfarería y el uso de plantas medicinales, camina con llamas y participa de prácticas que han sido parte de esta cultura por generaciones.
            </p>
            {/* Cita */}
            <p className="font-cormorant italic leading-[32px] text-[24px] w-full">
              Esta experiencia te invita a hacer, aprender y convivir, no solo a observar. Cada elemento —los oficios, los alimentos, las plantas, los gestos— habla de una vida cultural viva y compartida
            </p>
          </div>
        </div>

        {/* Botón */}
        <a
          href="#experiencia"
          className="border-b border-primary border-solid flex gap-[8px] items-center relative shrink-0 hover:opacity-70 transition-opacity"
          aria-label="Ver experiencia destacada"
        >
          <p className="font-dm-sans leading-[28px] not-italic text-[16px] text-primary whitespace-nowrap">
            Ver experincia
          </p>
          <div className="flex items-center justify-center relative shrink-0">
            <ArrowRightIcon />
          </div>
        </a>
      </div>
    </section>
  );
}

