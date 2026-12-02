import { Instagram } from 'lucide-react';
import { STORE_INFO } from '../data/menu';
import { buildWhatsAppInquiryUrl } from '../utils/order';

export function Footer() {
  return (
    <footer className="border-t border-[#FAF4EC]/10 bg-[#0D0A08] pt-10 pb-24 md:py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div className="flex items-center gap-4">
          <img
            src={STORE_INFO.logoUrl}
            alt="Caramelo Dog & Burguer"
            className="h-12 w-12 rounded-xl object-cover ring-1 ring-[#F59E0B]/30"
          />
          <div>
            <p className="font-display text-base font-extrabold text-[#FAF4EC]">
              {STORE_INFO.name}
            </p>
            <p className="mt-0.5 text-xs text-[#D6C7B8]">
              {STORE_INFO.address} · {STORE_INFO.hours}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[#D6C7B8]">
          <a href="#inicio" className="transition-colors hover:text-[#F59E0B]">
            Início
          </a>
          <a href="#cardapio" className="transition-colors hover:text-[#F59E0B]">
            Cardápio
          </a>
          <a href="#sobre" className="transition-colors hover:text-[#F59E0B]">
            A Casa
          </a>
          <a href="#localizacao" className="transition-colors hover:text-[#F59E0B]">
            Localização
          </a>
          <a
            href={STORE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#FAF4EC] transition-colors hover:text-[#F59E0B]"
          >
            <Instagram className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
            <span>Instagram</span>
          </a>
          <a
            href={buildWhatsAppInquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#F59E0B] transition-colors hover:text-[#FBBF24]"
          >
            WhatsApp
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-[#FAF4EC]/8 px-4 pt-6 text-xs text-[#D6C7B8]/70 sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} {STORE_INFO.name}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
