import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Smartphone } from 'lucide-react';
import { Tilt3D } from './Tilt3D';

type OfferSectionProps = {
  diagnosticContext?: {
    tempo?: string;
    valor?: string;
  };
  checkoutUrl: string;
  onCheckoutClick: () => void;
  offerRef: React.RefObject<HTMLElement | null>;
};

type ValueStackItem = {
  title: string;
  detail: string;
  valueLabel: string;
  isBonus?: boolean;
};

const VALUE_STACK: ValueStackItem[] = [
  {
    title: 'Guia Muse na Prática · Fórmula de 4 Partes (31 págs · 9 caps)',
    detail: 'O método exato (Objetivo + Limite + Prazo + Preferências) para acabar com respostas genéricas.',
    valueLabel: 'R$ 67',
  },
  {
    title: 'Biblioteca Pronta com 20 Modelos de Copiar e Colar',
    detail: 'Troque só o que está entre [colchetes] para compras, viagens, rotina, Instagram e negócios.',
    valueLabel: 'R$ 97',
  },
  {
    title: 'Bônus Cap. 7 · Clientes no Instagram sem Robôs',
    detail: 'Scripts humanos de primeira abordagem e retomada para fechar no direct e WhatsApp.',
    valueLabel: 'R$ 47',
    isBonus: true,
  },
  {
    title: 'Bônus · Checklists de Segurança Antes de Aprovar',
    detail: 'Evite armadilhas de frete, prazo ou erros de IA antes de comprar ou enviar qualquer mensagem.',
    valueLabel: 'R$ 27',
    isBonus: true,
  },
  {
    title: 'Bônus · Atualizações das Próximas Edições por E-mail',
    detail: 'Receba novos modelos e ajustes conforme o Muse evoluir, sem mensalidade.',
    valueLabel: 'R$ 37',
    isBonus: true,
  },
];

export const OfferSection: React.FC<OfferSectionProps> = ({
  diagnosticContext,
  checkoutUrl,
  onCheckoutClick,
  offerRef,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="oferta"
      ref={offerRef}
      className="bg-gradient-to-b from-transparent via-[#F5F2FB]/40 to-transparent px-4 py-8 sm:px-6 sm:py-14"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-7 lg:grid-cols-12 lg:gap-12">
        {/* Left 3D floating mockup */}
        <div className="flex flex-col items-center text-center lg:col-span-5">
          <Tilt3D intensity={6} className="w-full max-w-[280px] sm:max-w-[320px]">
            {!imgFailed ? (
              <img
                src="/img/pacote.webp"
                alt="Celular com capas do material e guia 3D do e-book Muse na Prática"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="animate-float-slow mx-auto h-44 w-auto object-contain drop-shadow-[0_24px_22px_rgba(58,46,123,0.16)] sm:h-64"
              />
            ) : (
              <div className="clay-raised mx-auto flex h-44 w-44 items-center justify-center rounded-3xl sm:h-52 sm:w-52">
                <Smartphone className="h-12 w-12 text-[#2F3BE8]" aria-hidden="true" />
              </div>
            )}
          </Tilt3D>

          <p className="mt-3 max-w-xs text-xs font-semibold leading-relaxed text-[#4A4F72] sm:mt-4 sm:max-w-sm sm:text-base">
            Uma única compra comparada direito ou 1 cliente recuperado já paga o guia inteiro — menos de{' '}
            <strong className="font-mono-tabular text-[#0E1442]">R$ 1,30 por dia</strong> no 1º mês.
          </p>
        </div>

        {/* Right 3D Clay Offer Card (Hormozi Grand Slam Value Stack) */}
        <div className="clay-raised rounded-3xl p-5 sm:p-8 lg:col-span-7">
          <p className="text-xs font-bold text-[#2F3BE8] sm:text-sm">
            Pacote Completo · Pagamento único · Acesso imediato
          </p>
          <h2 className="text-balance mt-1.5 text-2xl font-extrabold tracking-[-0.04em] text-[#0E1442] sm:text-3xl">
            Tudo que você libera agora para dominar o Muse grátis
          </h2>

          {diagnosticContext?.valor ? (
            <p className="mt-2.5 rounded-2xl border border-[#2F3BE8]/15 bg-[#F5F2FB] px-3.5 py-2.5 text-xs font-semibold leading-snug text-[#0E1442] sm:text-sm">
              No seu diagnóstico você estimou um impacto de{' '}
              <span className="text-[#2F3BE8]">{diagnosticContext.valor}</span>. Aqui você leva o sistema completo por
              uma fração disso — uma única vez.
            </p>
          ) : null}

          <ul className="mt-4 space-y-3 border-y border-[#0E1442]/10 py-4 sm:mt-5 sm:space-y-3.5 sm:py-5">
            {VALUE_STACK.map((item) => (
              <li key={item.title} className="flex items-start justify-between gap-3 text-sm sm:text-base">
                <div className="flex min-w-0 items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2F3BE8] sm:h-5 sm:w-5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-bold leading-snug text-[#0E1442]">
                      {item.isBonus ? (
                        <span className="mr-1.5 inline-block rounded-full bg-[#2F3BE8]/10 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#2F3BE8]">
                          Bônus
                        </span>
                      ) : null}
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#4A4F72] sm:text-[13px]">{item.detail}</p>
                  </div>
                </div>
                <span className="font-mono-tabular shrink-0 text-xs font-bold text-[#6B7094] line-through sm:text-sm">
                  {item.valueLabel}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 sm:mt-5">
            <div>
              <span className="font-mono-tabular text-xs text-[#6B7094] line-through sm:text-sm">
                Valor total somado: R$ 275,00
              </span>
              <div className="mt-0.5 flex items-baseline gap-2">
                <strong className="font-mono-tabular text-3xl font-extrabold tracking-tight text-[#2F3BE8] sm:text-5xl">
                  R$ 37,90
                </strong>
                <span className="text-xs font-semibold text-[#4A4F72] sm:text-sm">à vista no PIX ou cartão</span>
              </div>
            </div>
            <span className="font-mono-tabular rounded-full bg-[#EAF8F0] px-3 py-1 text-xs font-extrabold text-[#108A4C]">
              Economia de R$ 237,10
            </span>
          </div>

          <a
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="offer"
            onClick={onCheckoutClick}
            className="relative isolate mt-5 inline-flex min-h-[54px] w-full items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-[#2F3BE8] px-6 py-3.5 text-base font-bold text-white shadow-[0_14px_28px_rgba(47,59,232,0.24)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#2733D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F3BE8] sm:mt-6 sm:text-lg"
          >
            <span>Liberar pacote completo — R$ 37,90</span>
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="cta-shine-layer pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
          </a>

          <p className="mt-3 text-center text-xs font-medium text-[#4A4F72]">
            Compra segura Cakto · Entrega imediata no e-mail · Garantia blindada de 7 dias
          </p>
        </div>
      </div>
    </section>
  );
};
