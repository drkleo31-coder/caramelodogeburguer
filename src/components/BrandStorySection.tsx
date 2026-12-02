import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Flame, SlidersHorizontal, UtensilsCrossed } from 'lucide-react';
import { PHOTOS } from '../data/menu';
import type { CategoryId } from '../types/menu';

interface BrandStorySectionProps {
  onSelectCategory: (category: CategoryId) => void;
}

export function BrandStorySection({ onSelectCategory }: BrandStorySectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const horizontalTextX = useTransform(scrollYProgress, [0, 1], ['8%', '-18%']);
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['4%', '-6%']);

  const jumpToCategory = (category: CategoryId) => {
    onSelectCategory(category);
    const el = document.getElementById('cardapio');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="sobre"
      ref={containerRef}
      className="relative overflow-hidden border-b border-[#F59E0B]/15 bg-[#110D0A] py-16 sm:py-24"
    >
      {/* Scroll-driven big horizontal headline */}
      <div className="mb-12 overflow-hidden border-y border-[#FAF4EC]/10 py-4">
        <motion.p
          style={{ x: horizontalTextX }}
          className="font-display whitespace-nowrap text-3xl font-extrabold tracking-tight text-[#FAF4EC]/90 sm:text-5xl lg:text-6xl"
        >
          CHAPA QUENTE · QUEIJO DERRETIDO ·{' '}
          <span className="text-[#F59E0B]">SABOR CARAMELIZADO</span> · DO ANGUS AO DOG DOCE ·
        </motion.p>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Story & Menu Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="text-sm font-semibold text-[#F59E0B]">Nossa cozinha</p>
              <h2 className="font-display mt-2 text-balance text-3xl font-extrabold tracking-tight text-[#FAF4EC] sm:text-4xl">
                Cada lanche montado do seu jeito, na hora do pedido
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#D6C7B8]">
                Na <strong className="text-[#FAF4EC]">Caramelo Dog &amp; Burguer</strong>, você encontra
                desde o clássico X-Burguer Angus e cortes de Contra Filé até o Hot Dog
                completo com duas salsichas, purê de batata, vinagrete e batata palha —
                além da linha Dog Doce no pão de 17 cm.
              </p>

              <div className="mt-8 space-y-5 border-t border-[#FAF4EC]/10 pt-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#261B14] text-[#F59E0B]">
                    <Flame className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#FAF4EC]">
                      Burguer Angus, Frango e Contra Filé
                    </h3>
                    <p className="mt-1 text-sm text-[#D6C7B8]">
                      Opções do básico com queijo até versões completas com bacon, ovo, presunto e calabresa.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#261B14] text-[#F59E0B]">
                    <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#FAF4EC]">
                      Hot Dog tradicional e Caramelo Especial
                    </h3>
                    <p className="mt-1 text-sm text-[#D6C7B8]">
                      Recheados com 2 salsichas, purê cremoso, molhos clássicos e versões especiais com carne moída ou frango.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#261B14] text-[#F59E0B]">
                    <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#FAF4EC]">
                      Retire ingredientes com um toque
                    </h3>
                    <p className="mt-1 text-sm text-[#D6C7B8]">
                      Escolha qualquer lanche para abrir a lista completa de ingredientes, marcar o que deseja retirar e enviar observações.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Category Jump Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => jumpToCategory('burguer-angus')}
                className="min-h-[44px] rounded-xl border border-[#F59E0B]/35 bg-[#1B140F] px-4 py-2 text-sm font-semibold text-[#FAF4EC] transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
              >
                Explorar Burguer Angus
              </button>
              <button
                type="button"
                onClick={() => jumpToCategory('hot-dog')}
                className="min-h-[44px] rounded-xl border border-[#FAF4EC]/15 bg-[#1B140F] px-4 py-2 text-sm font-semibold text-[#FAF4EC] transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
              >
                Ver Hot Dogs
              </button>
              <button
                type="button"
                onClick={() => jumpToCategory('dog-doce')}
                className="min-h-[44px] rounded-xl border border-[#FAF4EC]/15 bg-[#1B140F] px-4 py-2 text-sm font-semibold text-[#FAF4EC] transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
              >
                Conhecer Dog Doce
              </button>
            </div>
          </motion.div>

          {/* Right: Layered Gastronomy Showcase with Parallax */}
          <div className="relative flex flex-col justify-center lg:col-span-6">
            <motion.div
              style={{ y: imageParallaxY }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <div className="overflow-hidden rounded-2xl border border-[#FAF4EC]/10 bg-[#1B140F] shadow-xl">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={PHOTOS.angus}
                    alt="Burguer Angus com queijo derretido, bacon, ovo, alface e tomate"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-medium text-[#F59E0B]">Chapa Artesanal</p>
                  <p className="font-display mt-0.5 text-base font-bold text-[#FAF4EC]">
                    Burguer Angus &amp; Contra Filé
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#FAF4EC]/10 bg-[#1B140F] shadow-xl sm:mt-8">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={PHOTOS.hotDog}
                    alt="Hot Dog brasileiro completo com 2 salsichas, purê de batata, vinagrete e batata palha"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-medium text-[#F59E0B]">2 Salsichas + Purê</p>
                  <p className="font-display mt-0.5 text-base font-bold text-[#FAF4EC]">
                    Hot Dog &amp; Caramelo Especial
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
