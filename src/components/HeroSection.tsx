import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Clock, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { STORE_INFO } from '../data/menu';
import { buildWhatsAppInquiryUrl } from '../utils/order';
import { CarameloMascotScene } from './CarameloMascotScene';
import { HeroAnimatedBackdrop } from './HeroAnimatedBackdrop';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#F59E0B]/15 bg-[#110D0A]"
    >
      {/* Cinematic Gastronomic Backdrop with Parallax */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src={STORE_INFO.heroImageUrl}
          alt="Hambúrguer Angus artesanal e Hot Dog completo da Caramelo Dog & Burguer"
          referrerPolicy="no-referrer"
          className="animate-hero-pan h-full w-full object-cover object-center opacity-60"
        />
        {/* Measured contrast scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#110D0A]/92 via-[#110D0A]/80 to-[#110D0A]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#110D0A] via-transparent to-[#110D0A]/65" />
        {/* Soft vignette to hide unrelated background text on top right */}
        <div className="absolute right-0 top-0 h-1/2 w-1/2 bg-[radial-gradient(circle_at_80%_20%,rgba(17,13,10,0.85),transparent_70%)]" />
      </motion.div>

      {/* Passing & Assembling Hot Dog + Burger Background Animation */}
      <HeroAnimatedBackdrop />

      {/* Floating ambient culinary ingredients in depth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="animate-float-slow absolute left-[8%] top-[22%] h-3 w-5 rotate-45 rounded-full bg-[#FBBF24]/25 blur-[0.5px]" />
        <div className="animate-float-delayed absolute left-[46%] top-[16%] h-4 w-4 rounded-full bg-[#EA580C]/20 blur-[1px]" />
        <div className="animate-float-slow absolute bottom-[18%] left-[38%] h-3 w-6 -rotate-12 rounded-full bg-[#F59E0B]/20" />
      </div>

      {/* Main Content */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Original Logo + Title + CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 flex items-center gap-4"
            >
              <div className="relative shrink-0">
                <div className="absolute -inset-2 rounded-2xl bg-[#F59E0B]/20 blur-xl" />
                <img
                  src={STORE_INFO.logoUrl}
                  alt="Caramelo Dog & Burguer — Logo oficial"
                  className="relative h-24 w-24 rounded-2xl object-cover shadow-2xl ring-2 ring-[#F59E0B]/40 sm:h-28 sm:w-28"
                />
              </div>
              <div className="space-y-1 text-sm text-[#D6C7B8]">
                <p className="font-semibold text-[#F59E0B]">Lanchonete Artesanal</p>
                <p className="text-[11px] sm:text-sm text-[#D6C7B8]/90">
                  Burguer Angus · Hot Dog Completo · Dog Doce
                </p>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-balance text-4xl font-extrabold tracking-tight text-[#FAF4EC] sm:text-5xl lg:text-6xl"
            >
              CARAMELO{' '}
              <span className="bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#EA580C] bg-clip-text text-transparent">
                DOG &amp; BURGUER
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-xl text-base leading-relaxed text-[#D6C7B8] sm:text-lg"
            >
              Hambúrguer Angus na chapa, Hot Dog tradicional com purê e batata palha,
              Contra Filé suculento e Dog Doce no pão de 17 cm. Personalize seus
              ingredientes na hora e envie direto para o nosso WhatsApp.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#cardapio"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#F59E0B] px-7 py-3.5 text-base font-extrabold text-[#110D0A] shadow-lg shadow-[#F59E0B]/20 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#FBBF24] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF4EC]"
              >
                <span>Ver Cardápio e Pedir</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#FAF4EC]/20 bg-[#1B140F]/85 px-6 py-3.5 text-base font-semibold text-[#FAF4EC] backdrop-blur-sm transition-all duration-150 hover:border-[#F59E0B]/60 hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                <MessageCircle className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                <span>Pedir no WhatsApp</span>
              </a>
            </motion.div>

            {/* Unboxed Metadata Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#FAF4EC]/10 pt-5 text-sm text-[#D6C7B8]"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                <span>{STORE_INFO.address}</span>
              </span>
              <span aria-hidden="true" className="hidden text-[#FAF4EC]/30 sm:inline">
                ·
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                <span>{STORE_INFO.hours}</span>
              </span>
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#F59E0B] transition-colors hover:text-[#FBBF24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>@caramelodogburguer</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Automated Mascot & Hot Dog Interactive Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <CarameloMascotScene />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
