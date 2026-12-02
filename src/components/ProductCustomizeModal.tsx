import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, MessageCircle, Minus, Plus, RotateCcw, ShoppingBag, X } from 'lucide-react';
import type { MenuItem } from '../types/menu';
import { buildWhatsAppInquiryUrl, formatBRL } from '../utils/order';
import { ProductVisual } from './ProductVisual';

interface ProductCustomizeModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (payload: {
    item: MenuItem;
    removedIngredients: string[];
    notes: string;
    quantity: number;
  }) => void;
}

export function ProductCustomizeModal({
  item,
  onClose,
  onAddToCart,
}: ProductCustomizeModalProps) {
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!item) return;
    setRemovedIngredients([]);
    setNotes('');
    setQuantity(1);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const toggleRemoveIngredient = (ingredient: string) => {
    setRemovedIngredients((prev) =>
      prev.includes(ingredient)
        ? prev.filter((i) => i !== ingredient)
        : [...prev, ingredient]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart({
      item,
      removedIngredients,
      notes,
      quantity,
    });
  };

  const lineTotal = item.price * quantity;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="customize-modal-title"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl border border-[#F59E0B]/25 bg-[#1B140F] shadow-2xl sm:rounded-3xl"
      >
        {/* Top Photo Header */}
        <div className="relative h-48 w-full shrink-0 sm:h-56">
          <ProductVisual item={item} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar personalização"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF4EC]/20 bg-[#110D0A]/85 text-[#FAF4EC] backdrop-blur-md transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6 caramelo-scroll">
            {/* Title + Price */}
            <div className="border-b border-[#FAF4EC]/10 pb-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
                {item.categoryLabel}
              </p>
              <div className="mt-1 flex items-baseline justify-between gap-4">
                <h2
                  id="customize-modal-title"
                  className="font-display text-2xl font-extrabold text-[#FAF4EC]"
                >
                  {item.name}
                </h2>
                <span className="font-display shrink-0 tabular-nums text-2xl font-extrabold text-[#F59E0B]">
                  {formatBRL(item.price)}
                </span>
              </div>
              {item.hasConfirmedDescription && item.description ? (
                <p className="mt-2 text-sm leading-relaxed text-[#D6C7B8]">
                  {item.description}
                </p>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-[#D6C7B8]">
                  Os ingredientes completos deste item não estão cadastrados no cardápio digital.
                  Você pode consultar detalhes no WhatsApp ou adicionar ao pedido com suas observações.
                </p>
              )}
            </div>

            {/* Ingredient Removal Checklist (only when confirmed ingredients exist) */}
            {item.hasConfirmedDescription && item.ingredients.length > 0 ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#FAF4EC]">
                      Personalizar ingredientes
                    </h3>
                    <p className="text-xs text-[#D6C7B8]">
                      Toque em qualquer ingrediente caso deseje retirar do seu lanche:
                    </p>
                  </div>
                  {removedIngredients.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setRemovedIngredients([])}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#F59E0B] hover:bg-[#261B14]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Manter todos</span>
                    </button>
                  )}
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {item.ingredients.map((ingredient) => {
                    const isRemoved = removedIngredients.includes(ingredient);
                    return (
                      <button
                        key={ingredient}
                        type="button"
                        role="checkbox"
                        aria-checked={isRemoved}
                        aria-label={`Retirar ${ingredient}`}
                        onClick={() => toggleRemoveIngredient(ingredient)}
                        className={`flex min-h-[46px] items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all duration-150 ${
                          isRemoved
                            ? 'border-[#EA580C]/70 bg-[#EA580C]/15 text-[#FAF4EC]'
                            : 'border-[#FAF4EC]/12 bg-[#110D0A]/60 text-[#FAF4EC] hover:border-[#F59E0B]/40'
                        }`}
                      >
                        <span
                          className={`font-medium ${
                            isRemoved ? 'line-through text-[#D6C7B8]/70' : 'text-[#FAF4EC]'
                          }`}
                        >
                          {ingredient}
                        </span>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold ${
                            isRemoved
                              ? 'bg-[#EA580C] text-[#FAF4EC]'
                              : 'bg-[#261B14] text-[#F59E0B]'
                          }`}
                        >
                          {isRemoved ? (
                            <>
                              <X className="h-3 w-3" aria-hidden="true" />
                              <span>Retirar</span>
                            </>
                          ) : (
                            <>
                              <Check className="h-3 w-3" aria-hidden="true" />
                              <span>Incluído</span>
                            </>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#F59E0B]/25 bg-[#110D0A]/70 p-4">
                <p className="text-sm font-medium text-[#FAF4EC]">
                  Quer confirmar os ingredientes ou acompanhamentos antes de pedir?
                </p>
                <a
                  href={buildWhatsAppInquiryUrl(item.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#F59E0B]/40 bg-[#261B14] px-4 py-2 text-sm font-semibold text-[#F59E0B] transition-colors hover:bg-[#F59E0B] hover:text-[#110D0A]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Consultar {item.name} no WhatsApp</span>
                </a>
              </div>
            )}

            {/* Additional Observations */}
            <div>
              <label
                htmlFor="item-notes"
                className="font-display block text-sm font-bold text-[#FAF4EC]"
              >
                Observações adicionais
              </label>
              <textarea
                id="item-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex: fruta escolhida (no Dog Doce), ponto da carne, maionese à parte..."
                className="mt-2 w-full rounded-xl border border-[#FAF4EC]/15 bg-[#110D0A] p-3 text-sm text-[#FAF4EC] placeholder:text-[#D6C7B8]/50 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/30"
              />
            </div>
          </div>

          {/* Sticky Footer: Quantity + Add to Order */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF4EC]/10 bg-[#16100C] p-4 sm:px-6">
            <div className="flex items-center gap-2 rounded-xl border border-[#FAF4EC]/15 bg-[#110D0A] p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Diminuir quantidade"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-[#FAF4EC] transition-colors hover:bg-[#261B14] disabled:opacity-40"
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span
                aria-live="polite"
                className="min-w-[2.25rem] text-center tabular-nums text-base font-bold text-[#FAF4EC]"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Aumentar quantidade"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-[#FAF4EC] transition-colors hover:bg-[#261B14]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3 text-sm font-extrabold text-[#110D0A] shadow-lg transition-all duration-150 hover:bg-[#FBBF24] active:scale-[0.99] sm:text-base"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">
                Adicionar ao pedido · {formatBRL(lineTotal)}
              </span>
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
