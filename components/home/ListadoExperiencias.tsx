"use client";

import Image from "next/image";
import Link from "next/link";

const imgTurikunsaSernatur97891 = "http://localhost:3845/assets/1257488fa4b488bffcbf465e9090339340061702.png";
const imgTurikunsaSernatur99901 = "http://localhost:3845/assets/928572d9c9ef51af7c765f294e4e85475877973c.png";
const imgTurikunsaSernatur91852 = "http://localhost:3845/assets/6414b56927e05a8a44265d8197c5cee05221c6bd.png";
const imgVector = "http://localhost:3845/assets/e376f8b8b41703ec92f7a034c75e1d427e8adab5.svg";
const imgVector1 = "http://localhost:3845/assets/aa2f5598ebaab683b839cce6ee66363c51502f69.svg";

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

function MapMarkerIcon() {
  return (
    <div className="relative shrink-0 w-[15px] h-[15px]">
      <img 
        alt="" 
        src={imgVector1} 
        className="block max-w-none size-full"
      />
    </div>
  );
}

interface ExperienciaCardProps {
  imagen: string;
  titulo: string;
  descripcion: string;
  ubicacion: string;
  href: string;
}

function ExperienciaCard({ imagen, titulo, descripcion, ubicacion, href }: ExperienciaCardProps) {
  return (
    <div className="flex flex-col gap-[40px] items-start relative shrink-0 w-[360px]">
      {/* Imagen */}
      <div className="bg-[#d3d3d3] h-[480px] overflow-hidden relative rounded-[4px] shrink-0 w-full">
        <Image
          src={imagen}
          alt={titulo}
          fill
          className="object-cover object-center"
        />
      </div>

      {/* Contenido */}
      <div className="flex flex-col gap-[24px] items-start relative shrink-0 w-[328.742px]">
        {/* Título */}
        <h3 className="font-cormorant leading-[28px] not-italic text-[#1b1919] text-[24px] w-full">
          {titulo}
        </h3>

        {/* Descripción y ubicación */}
        <div className="flex flex-col gap-[16px] items-start relative shrink-0 w-full">
          {/* Descripción */}
          <p className="font-dm-sans leading-[28px] not-italic text-[16px] text-[rgba(57,52,52,0.7)] w-full">
            {descripcion}
          </p>
          {/* Ubicación */}
          <div className="flex gap-[8px] items-center relative shrink-0">
            <MapMarkerIcon />
            <p className="font-dm-sans leading-normal not-italic text-[12px] text-[rgba(46,42,42,0.5)] whitespace-nowrap uppercase">
              {ubicacion}
            </p>
          </div>
        </div>

        {/* Botón */}
        <Link
          href={href}
          className="border-b border-primary border-solid flex gap-[8px] items-center relative shrink-0 hover:opacity-70 transition-opacity"
          aria-label={`Ver experiencia ${titulo}`}
        >
          <p className="font-dm-sans leading-[28px] not-italic text-[16px] text-primary whitespace-nowrap">
            Ver experincia
          </p>
          <div className="flex items-center justify-center relative shrink-0">
            <ArrowRightIcon />
          </div>
        </Link>
      </div>
    </div>
  );
}

export default function ListadoExperiencias() {
  const experiencias = [
    {
      imagen: imgTurikunsaSernatur97891,
      titulo: "Turikunza — Cultura Lickanantay",
      descripcion: "Vive prácticas ancestrales junto a una familia anfitriona, recorriendo el territorio a su propio ritmo.",
      ubicacion: "San Pedro de Atacama",
      href: "#turikunza"
    },
    {
      imagen: imgTurikunsaSernatur99901,
      titulo: "Sabores del desierto",
      descripcion: "Comparte un almuerzo tradicional preparado en casa, con sabores propios de la cultura Lickanantay.",
      ubicacion: "toconao",
      href: "#sabores-desierto"
    },
    {
      imagen: imgTurikunsaSernatur91852,
      titulo: "Alfarería ancestral",
      descripcion: "Conoce la alfarería tradicional transmitida de generación en generación por familias del territorio.",
      ubicacion: "San Pedro de Atacama",
      href: "#alfareria-ancestral"
    }
  ];

  return (
    <section className="bg-light flex flex-col gap-[40px] items-center pb-[192px] pt-[96px] px-0">
      {/* Header */}
      <div className="flex items-end justify-between relative shrink-0 w-[1144px]">
        <div className="flex flex-col items-start relative shrink-0 w-[458.445px]">
          <div className="flex flex-col gap-[16px] items-start leading-normal not-italic relative shrink-0 w-full">
            {/* Eyebrow */}
            <p className="font-dm-sans h-[18px] text-primary text-[12px] uppercase w-full">
              experiencias
            </p>
            {/* Título */}
            <h2 className="font-cormorant text-dark-text text-[32px] w-full">
              Rituales para vivir
            </h2>
          </div>
        </div>
        {/* Botón Ver todo */}
        <Link
          href="#todas-experiencias"
          className="flex gap-[8px] items-center relative shrink-0 hover:opacity-70 transition-opacity"
          aria-label="Ver todas las experiencias"
        >
          <p className="font-dm-sans leading-[28px] not-italic text-primary text-[16px] whitespace-nowrap">
            Ver todo
          </p>
          <div className="flex items-center justify-center relative shrink-0">
            <ArrowRightIcon />
          </div>
        </Link>
      </div>

      {/* Grid de experiencias */}
      <div className="flex gap-[32px] items-center justify-center relative shrink-0 w-full">
        {experiencias.map((experiencia, index) => (
          <ExperienciaCard
            key={index}
            imagen={experiencia.imagen}
            titulo={experiencia.titulo}
            descripcion={experiencia.descripcion}
            ubicacion={experiencia.ubicacion}
            href={experiencia.href}
          />
        ))}
      </div>
    </section>
  );
}

