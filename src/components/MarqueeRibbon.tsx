export function MarqueeRibbon() {
  const rowOne = [
    'CARAMELO DOG & BURGUER',
    'BURGUER ANGUS',
    'HOT DOG DUPLO',
    'CARAMELO CARNE',
    'CONTRA FILÉ NA CHAPA',
    'X-TUDO FRANGO',
  ];

  const rowTwo = [
    'DOG DOCE PÃO 17 CM',
    'X-BACON EGG',
    'DOG CALABRESA',
    'CARAMELO FRANGO',
    'MISTO QUENTE',
    'COMBO DOG DUPLO',
  ];

  return (
    <div
      aria-label="Destaques do cardápio Caramelo Dog & Burguer"
      className="marquee-container relative overflow-hidden border-b border-[#F59E0B]/15 bg-[#1B140F] select-none"
    >
      {/* Top golden ribbon */}
      <div className="border-b border-[#110D0A]/20 bg-[#F59E0B] py-2.5 text-[#110D0A]">
        <div className="animate-marquee flex items-center gap-6">
          {[...rowOne, ...rowOne].map((label, idx) => (
            <span
              key={`r1-${idx}`}
              className="font-display inline-flex shrink-0 items-center gap-6 whitespace-nowrap text-sm font-extrabold tracking-wide sm:text-base"
            >
              <span>{label}</span>
              <span aria-hidden="true" className="text-[#110D0A]/45">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Bottom dark roast ribbon */}
      <div className="bg-[#16100C] py-2.5 text-[#FAF4EC]/85">
        <div className="animate-marquee-reverse flex items-center gap-6">
          {[...rowTwo, ...rowTwo].map((label, idx) => (
            <span
              key={`r2-${idx}`}
              className="font-display inline-flex shrink-0 items-center gap-6 whitespace-nowrap text-xs font-bold tracking-wider sm:text-sm"
            >
              <span>{label}</span>
              <span aria-hidden="true" className="text-[#F59E0B]">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
