import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { CartItem } from '../types/menu';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  calculateCartTotals,
  formatBRL,
} from '../utils/order';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { itemCount, subtotal } = calculateCartTotals(items);
  const whatsappUrl = buildWhatsAppOrderUrl(items, customerNote);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppOrderMessage(items, customerNote));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked in restricted contexts; anchor link still works directly
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-[#F59E0B]/20 bg-[#16100C] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#FAF4EC]/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="font-display text-lg font-extrabold text-[#FAF4EC]"
            >
              Seu Pedido ({itemCount})
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FAF4EC]/12 bg-[#1B140F] text-[#FAF4EC] transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F59E0B]/25 bg-[#1B140F] text-[#F59E0B]">
              <ShoppingBag className="h-8 w-8" aria-hidden="true" />
            </div>
            <h3 className="font-display mt-5 text-xl font-bold text-[#FAF4EC]">
              Seu pedido está vazio
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#D6C7B8]">
              Escolha seus lanches no cardápio, retire os ingredientes que preferir e monte
              seu pedido para enviar no WhatsApp.
            </p>
            <a
              href="#cardapio"
              onClick={onClose}
              className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#F59E0B] px-6 py-3 text-sm font-extrabold text-[#110D0A] transition-colors hover:bg-[#FBBF24]"
            >
              Explorar Cardápio
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto p-5 caramelo-scroll">
              <div className="flex items-center justify-between text-xs text-[#D6C7B8]">
                <span>Revise os itens e personalizações antes de enviar</span>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="font-semibold text-[#D6C7B8] underline underline-offset-2 hover:text-[#EA580C]"
                >
                  Limpar tudo
                </button>
              </div>

              {items.map((item) => (
                <div
                  key={item.cartKey}
                  className="rounded-2xl border border-[#FAF4EC]/10 bg-[#1B140F] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-[#F59E0B]">
                        {item.categoryLabel}
                      </p>
                      <h3 className="font-display text-base font-bold text-[#FAF4EC]">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 tabular-nums text-xs text-[#D6C7B8]">
                        {formatBRL(item.unitPrice)} cada
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.cartKey)}
                      aria-label={`Remover ${item.name} do pedido`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#D6C7B8]/70 transition-colors hover:bg-[#261B14] hover:text-[#EA580C]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Preserved Customizations */}
                  {(item.removedIngredients.length > 0 || item.notes) && (
                    <div className="mt-3 space-y-1 border-t border-[#FAF4EC]/8 pt-2.5 text-xs">
                      {item.removedIngredients.length > 0 && (
                        <p className="text-[#FBBF24]">
                          <strong className="font-semibold">Retirar:</strong>{' '}
                          {item.removedIngredients.join(', ')}
                        </p>
                      )}
                      {item.notes && (
                        <p className="text-[#D6C7B8]">
                          <strong className="font-semibold text-[#FAF4EC]">Obs:</strong>{' '}
                          {item.notes}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Stepper + Line Price */}
                  <div className="mt-3 flex items-center justify-between border-t border-[#FAF4EC]/8 pt-3">
                    <div className="flex items-center gap-1 rounded-lg border border-[#FAF4EC]/12 bg-[#110D0A] p-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.cartKey, -1)}
                        aria-label={`Diminuir quantidade de ${item.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-md text-[#FAF4EC] hover:bg-[#261B14]"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-[1.75rem] text-center tabular-nums text-sm font-bold text-[#FAF4EC]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.cartKey, 1)}
                        aria-label={`Aumentar quantidade de ${item.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-md text-[#FAF4EC] hover:bg-[#261B14]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <span className="font-display tabular-nums text-base font-extrabold text-[#FAF4EC]">
                      {formatBRL(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}

              {/* General Order Notes */}
              <div className="pt-2">
                <label
                  htmlFor="order-general-note"
                  className="block text-xs font-semibold text-[#D6C7B8]"
                >
                  Observações gerais ou endereço para entrega (opcional)
                </label>
                <textarea
                  id="order-general-note"
                  rows={2}
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                  placeholder="Ex: Retirar no balcão ou informar endereço e forma de pagamento..."
                  className="mt-1.5 w-full rounded-xl border border-[#FAF4EC]/15 bg-[#110D0A] p-3 text-sm text-[#FAF4EC] placeholder:text-[#D6C7B8]/50 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/30"
                />
              </div>
            </div>

            {/* Footer Totals & WhatsApp Checkout */}
            <div className="border-t border-[#FAF4EC]/10 bg-[#110D0A] p-5 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-[#D6C7B8]">Total do pedido</span>
                <span className="font-display tabular-nums text-2xl font-extrabold text-[#F59E0B]">
                  {formatBRL(subtotal)}
                </span>
              </div>

              <p className="text-xs leading-relaxed text-[#D6C7B8]/85">
                Ao clicar em finalizar, o resumo será aberto no WhatsApp para você enviar.
                O pedido só é confirmado após o envio da mensagem e atendimento da loja.
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3 text-base font-extrabold text-[#110D0A] shadow-lg transition-all duration-150 hover:bg-[#FBBF24]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>Enviar Pedido no WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-[#FAF4EC]/15 bg-[#1B140F] px-4 py-2 text-xs font-semibold text-[#D6C7B8] transition-colors hover:border-[#F59E0B]/50 hover:text-[#FAF4EC]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                    <span className="text-[#F59E0B]">Resumo copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar mensagem do pedido</span>
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </motion.aside>
    </div>
  );
}
