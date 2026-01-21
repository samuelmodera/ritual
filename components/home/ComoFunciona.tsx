const pasos = [
  {
    titulo: "Explora experiencias",
    descripcion:
      "Descubre rituales culturales creados y compartidos por familias anfitrionas.",
  },
  {
    titulo: "Revisa detalles y disponibilidad",
    descripcion:
      "Conoce qué incluye cada experiencia, quién la guía y cuándo puedes vivirla.",
  },
  {
    titulo: "Reserva y participa",
    descripcion:
      "Reserva de forma simple y vive la experiencia junto a sus anfitriones.",
  },
];

export default function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      className="bg-[var(--sand,#ede7de)] flex flex-col items-center py-[192px] px-0"
    >
      <div className="flex flex-col items-center text-center w-full max-w-[1144px] gap-[96px]">
        <div className="w-[458px] flex flex-col items-center gap-[16px]">
          <p className="font-dm-sans text-[12px] text-[var(--primary,#945138)] uppercase leading-normal">
            COMO FUNCIONA
          </p>
          <h2 className="font-cormorant text-[32px] text-dark-text leading-[40px]">
            Experiencias reales, organizadas para que solo tengas que vivirlas.
          </h2>
        </div>

        <div className="flex items-start justify-center gap-[112px] w-full">
          {pasos.map((paso, index) => (
            <div key={paso.titulo} className="w-[304.5px] flex flex-col gap-[24px] items-start">
              <div className="relative h-[20px] w-[20px]">
                {index === 0 && (
                  <span className="block h-[20px] w-[20px] rounded-full border border-[var(--primary,#945138)]" />
                )}
                {index === 1 && (
                  <div className="relative h-[20px] w-[20px] rounded-full border border-[var(--primary,#945138)] flex items-center justify-center">
                    <span className="h-[6px] w-[6px] rounded-full bg-[var(--primary,#945138)]" />
                  </div>
                )}
                {index === 2 && (
                  <span className="block h-[20px] w-[20px] rounded-full bg-[var(--primary,#945138)]" />
                )}
              </div>

              <h3 className="font-cormorant text-[24px] leading-[32px] text-dark-text">
                {paso.titulo}
              </h3>
              <p className="font-dm-sans text-[16px] leading-[28px] text-[rgba(57,52,52,0.7)]">
                {paso.descripcion}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-[8px] border-b border-b-[var(--primary,#945138)] pb-1">
          <button className="font-dm-sans text-[16px] text-[var(--primary,#945138)]">Explorar experiencias</button>
          <span className="text-[var(--primary,#945138)]">→</span>
        </div>
      </div>
    </section>
  );
}
