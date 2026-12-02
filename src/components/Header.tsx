import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { STORE_INFO } from '../data/menu';
import { buildWhatsAppInquiryUrl } from '../utils/order';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Cardápio', href: '#cardapio' },
    { label: 'A Casa', href: '#sobre' },
    { label: 'Localização', href: '#localizacao' },
    {
      label: 'WhatsApp',
      href: buildWhatsAppInquiryUrl(),
      external: true,
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#F59E0B]/15 bg-[#110D0A]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark + original logo */}
        <a
          href="#inicio"
          className="flex min-w-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#110D0A] rounded-lg"
        >
          <img
            src={STORE_INFO.logoUrl}
            alt="Logo Caramelo Dog & Burguer"
            className="h-9 w-9 shrink-0 rounded-lg object-cover ring-1 ring-[#F59E0B]/30 sm:h-10 sm:w-10"
          />
          <span className="font-display truncate text-sm font-extrabold tracking-tight text-[#FAF4EC] sm:text-lg">
            Caramelo <span className="text-[#F59E0B]">Dog &amp; Burguer</span>
          </span>
        </a>

        {/* Zone 2: 4 single-line nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#D6C7B8]"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="relative whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (Pedido / Cart) + mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir pedido com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#F59E0B] px-3 py-2 text-xs font-bold text-[#110D0A] shadow-sm transition-all duration-150 hover:bg-[#FBBF24] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF4EC] sm:min-h-[44px] sm:gap-2 sm:px-4 sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Pedido</span>
            <span className="tabular-nums rounded-md bg-[#110D0A]/15 px-1.5 py-0.5 text-xs font-extrabold">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-[#FAF4EC]/15 bg-[#1B140F] text-[#FAF4EC] transition-colors hover:border-[#F59E0B]/50 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegação mobile"
          className="border-t border-[#F59E0B]/15 bg-[#16100C] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#FAF4EC] transition-colors hover:bg-[#261B14] hover:text-[#F59E0B]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
