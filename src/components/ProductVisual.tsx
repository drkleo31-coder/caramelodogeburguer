import { useState } from 'react';
import { Utensils } from 'lucide-react';
import { STORE_INFO } from '../data/menu';
import type { MenuItem } from '../types/menu';

interface ProductVisualProps {
  item: MenuItem;
  className?: string;
}

export function ProductVisual({ item, className = '' }: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!item.imageUrl || imgFailed) {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#261B14] via-[#1B140F] to-[#110D0A] p-4 text-center ${className}`}
      >
        <img
          src={STORE_INFO.heroImageUrl}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 blur-sm"
        />
        <div className="relative z-10 flex flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F59E0B]/30 bg-[#110D0A]/80 text-[#F59E0B] shadow-inner">
            <Utensils className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="font-display text-sm font-bold text-[#FAF4EC]">
            {item.name}
          </p>
          <p className="text-xs text-[#D6C7B8]/85">
            Imagem ilustrativa · Consulte detalhes no WhatsApp
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#16100C] ${className}`}>
      <img
        src={item.imageUrl}
        alt={item.imageAlt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${item.imageFocusClass ?? 'object-center'}`}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#110D0A]/65 via-transparent to-transparent" />
    </div>
  );
}
