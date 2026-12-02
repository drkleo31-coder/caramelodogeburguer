import { motion } from 'motion/react';
import { MessageCircle, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, MENU_ITEMS } from '../data/menu';
import type { CategoryId, MenuItem } from '../types/menu';
import { buildWhatsAppInquiryUrl, filterMenuItems, formatBRL } from '../utils/order';
import { ProductVisual } from './ProductVisual';

interface MenuCatalogSectionProps {
  selectedCategory: CategoryId | 'todos';
  onSelectCategory: (category: CategoryId | 'todos') => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenCustomize: (item: MenuItem) => void;
}

export function MenuCatalogSection({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onOpenCustomize,
}: MenuCatalogSectionProps) {
  const filteredItems = filterMenuItems(MENU_ITEMS, selectedCategory, searchQuery);
  const activeCategoryMeta =
    selectedCategory === 'todos'
      ? null
      : CATEGORIES.find((cat) => cat.id === selectedCategory) ?? null;

  return (
    <section
      id="cardapio"
      aria-labelledby="cardapio-heading"
      className="relative bg-[#110D0A] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title + Search */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#F59E0B]">Cardápio completo</p>
            <h2
              id="cardapio-heading"
              className="font-display mt-2 text-balance text-3xl font-extrabold tracking-tight text-[#FAF4EC] sm:text-4xl lg:text-5xl"
            >
              Escolha seu lanche e personalize
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#D6C7B8] sm:text-base">
              Toque em qualquer item para ver todos os ingredientes, retirar o que preferir
              e adicionar observações ao seu pedido.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-80">
            <label htmlFor="menu-search" className="sr-only">
              Buscar lanche ou ingrediente
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#D6C7B8]/70"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar lanche ou ingrediente..."
                className="min-h-[44px] w-full rounded-xl border border-[#FAF4EC]/15 bg-[#1B140F] pl-10 pr-10 text-sm text-[#FAF4EC] placeholder:text-[#D6C7B8]/55 transition-colors focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/30"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpar busca"
                  className="absolute right-2 flex h-8 w-8 items-center justify-center rounded-lg text-[#D6C7B8] hover:bg-[#261B14] hover:text-[#FAF4EC]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar cardápio por categoria"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 lg:flex-wrap lg:overflow-visible caramelo-scroll"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'todos'}
            onClick={() => onSelectCategory('todos')}
            className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-150 ${
              selectedCategory === 'todos'
                ? 'bg-[#F59E0B] text-[#110D0A] shadow-sm'
                : 'border border-[#FAF4EC]/10 bg-[#1B140F] text-[#D6C7B8] hover:border-[#F59E0B]/40 hover:text-[#FAF4EC]'
            }`}
          >
            Todos ({MENU_ITEMS.length})
          </button>

          {CATEGORIES.map((category) => {
            const count = MENU_ITEMS.filter((i) => i.categoryId === category.id).length;
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category.id)}
                className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-150 ${
                  active
                    ? 'bg-[#F59E0B] text-[#110D0A] shadow-sm'
                    : 'border border-[#FAF4EC]/10 bg-[#1B140F] text-[#D6C7B8] hover:border-[#F59E0B]/40 hover:text-[#FAF4EC]'
                }`}
              >
                {category.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Active Category Context Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#FAF4EC]/10 pb-4 text-sm text-[#D6C7B8]">
          <div>
            <span className="font-semibold text-[#FAF4EC]">
              {activeCategoryMeta ? activeCategoryMeta.label : 'Todas as categorias'}
            </span>
            {activeCategoryMeta && (
              <>
                <span aria-hidden="true" className="mx-2 text-[#FAF4EC]/30">
                  ·
                </span>
                <span>{activeCategoryMeta.tagline}</span>
              </>
            )}
          </div>
          <p className="tabular-nums text-xs sm:text-sm">
            {filteredItems.length}{' '}
            {filteredItems.length === 1 ? 'opção encontrada' : 'opções encontradas'}
          </p>
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#FAF4EC]/10 bg-[#1B140F] p-10 text-center">
            <p className="font-display text-xl font-bold text-[#FAF4EC]">
              Nenhum lanche encontrado para &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-[#D6C7B8]">
              Tente outro nome, ingrediente ou limpe os filtros para ver todo o cardápio.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('todos');
                onSearchChange('');
              }}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#F59E0B] px-6 py-2.5 text-sm font-bold text-[#110D0A] transition-colors hover:bg-[#FBBF24]"
            >
              Mostrar todo o cardápio
            </button>
          </div>
        ) : (
          /* Product Grid */
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min(idx * 0.02, 0.18),
                  ease: [0.16, 1, 0.3, 1],
                }}
                data-testid={`product-card-${item.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#FAF4EC]/10 bg-[#1B140F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F59E0B]/40 hover:shadow-xl hover:shadow-black/40"
              >
                {/* 4:3 Image Container */}
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ProductVisual item={item} />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    {/* Unboxed clean metadata line */}
                    <div className="flex items-center gap-2 text-xs font-medium text-[#D6C7B8]">
                      <span className="text-[#F59E0B]">{item.categoryLabel}</span>
                      {item.highlightNote && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.highlightNote}</span>
                        </>
                      )}
                    </div>

                    {/* Title & Price */}
                    <div className="mt-1.5 flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-lg font-bold leading-snug text-[#FAF4EC]">
                        {item.name}
                      </h3>
                      <span className="font-display shrink-0 tabular-nums text-lg font-extrabold text-[#F59E0B]">
                        {formatBRL(item.price)}
                      </span>
                    </div>

                    {/* Confirmed Description or Transparent Notice */}
                    {item.hasConfirmedDescription && item.description ? (
                      <p className="mt-2.5 text-sm leading-relaxed text-[#D6C7B8]">
                        {item.description}
                      </p>
                    ) : (
                      <p className="mt-2.5 text-sm leading-relaxed text-[#D6C7B8]/80">
                        Detalhes e ingredientes sob consulta pelo WhatsApp.
                      </p>
                    )}
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 flex flex-col gap-2 pt-3 border-t border-[#FAF4EC]/8">
                    <button
                      type="button"
                      onClick={() => onOpenCustomize(item)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#261B14] px-4 py-2.5 text-sm font-bold text-[#FAF4EC] ring-1 ring-[#F59E0B]/30 transition-all duration-150 hover:bg-[#F59E0B] hover:text-[#110D0A] hover:ring-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                    >
                      <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {item.hasConfirmedDescription
                          ? 'Personalizar e Pedir'
                          : 'Adicionar ou Consultar'}
                      </span>
                    </button>

                    {!item.hasConfirmedDescription && (
                      <a
                        href={buildWhatsAppInquiryUrl(item.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#F59E0B] transition-colors hover:bg-[#261B14]/70"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Consultar detalhes no WhatsApp</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
