import { motion } from 'motion/react';
import { Clock, ExternalLink, Instagram, MapPin, MessageCircle, ShoppingBag } from 'lucide-react';
import { STORE_INFO } from '../data/menu';
import { buildWhatsAppInquiryUrl } from '../utils/order';

interface LocationHoursSectionProps {
  onOpenCart: () => void;
  cartCount: number;
}

export function LocationHoursSection({
  onOpenCart,
  cartCount,
}: LocationHoursSectionProps) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${STORE_INFO.name}, ${STORE_INFO.address}`
  )}`;

  return (
    <section
      id="localizacao"
      aria-labelledby="localizacao-heading"
      className="border-t border-[#F59E0B]/15 bg-[#16100C] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Location & Hours Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-3xl border border-[#FAF4EC]/10 bg-[#1B140F] p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <p className="text-sm font-semibold text-[#F59E0B]">
                Onde estamos e horários
              </p>
              <h2
                id="localizacao-heading"
                className="font-display mt-2 text-balance text-3xl font-extrabold text-[#FAF4EC] sm:text-4xl"
              >
                Venha nos visitar ou peça de onde estiver
              </h2>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#261B14] text-[#F59E0B]">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#FAF4EC]">
                      Endereço
                    </h3>
                    <p className="mt-1 text-base text-[#D6C7B8]">
                      {STORE_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#261B14] text-[#F59E0B]">
                    <Clock className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#FAF4EC]">
                      Horário de atendimento
                    </h3>
                    <p className="mt-1 text-base text-[#D6C7B8]">
                      {STORE_INFO.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[#FAF4EC]/10 pt-6">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#FAF4EC]/15 bg-[#110D0A] px-5 py-2.5 text-sm font-semibold text-[#FAF4EC] transition-colors hover:border-[#F59E0B]/60 hover:text-[#F59E0B]"
              >
                <span>Abrir no Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#261B14] px-5 py-2.5 text-sm font-semibold text-[#F59E0B] ring-1 ring-[#F59E0B]/30 transition-colors hover:bg-[#F59E0B] hover:text-[#110D0A]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
              </a>

              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#FAF4EC]/15 bg-[#110D0A] px-5 py-2.5 text-sm font-semibold text-[#FAF4EC] transition-colors hover:border-[#F59E0B]/60 hover:text-[#F59E0B]"
              >
                <Instagram className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                <span>Ver Instagram</span>
              </a>
            </div>
          </motion.div>

          {/* Final High-Impact Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#F59E0B]/30 bg-gradient-to-br from-[#261B14] via-[#1B140F] to-[#110D0A] p-6 sm:p-8 lg:col-span-6"
          >
            <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#F59E0B]/15 blur-3xl" />

            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <img
                  src={STORE_INFO.logoUrl}
                  alt="Caramelo Dog & Burguer"
                  className="h-14 w-14 rounded-xl object-cover ring-1 ring-[#F59E0B]/40"
                />
                <p className="text-sm font-semibold text-[#F59E0B]">
                  Pedido rápido sem complicação
                </p>
              </div>

              <h3 className="font-display mt-5 text-balance text-3xl font-extrabold text-[#FAF4EC] sm:text-4xl">
                Bateu a fome agora? Seu lanche está a um clique.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#D6C7B8]">
                Monte seu carrinho com todas as personalizações de ingredientes ou fale
                diretamente com nossa equipe pelo WhatsApp para tirar dúvidas sobre combos
                e novidades.
              </p>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap gap-3">
              {cartCount > 0 ? (
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3 text-base font-extrabold text-[#110D0A] shadow-lg transition-colors hover:bg-[#FBBF24]"
                >
                  <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                  <span>Revisar Pedido ({cartCount})</span>
                </button>
              ) : (
                <a
                  href="#cardapio"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3 text-base font-extrabold text-[#110D0A] shadow-lg transition-colors hover:bg-[#FBBF24]"
                >
                  <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                  <span>Montar Meu Pedido</span>
                </a>
              )}

              <a
                href={buildWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#FAF4EC]/20 bg-[#110D0A]/80 px-6 py-3 text-base font-semibold text-[#FAF4EC] transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
              >
                <MessageCircle className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
                <span>Pedir pelo WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
