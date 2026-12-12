import React, { useState } from 'react';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import { SHORT_FAQ } from '../data/models';

export const GuaranteeAndFaq: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');

  return (
    <>
      {/* Dedicated Hormozi Risk Reversal Block (Mobile-First) */}
      <section aria-label="Garantia de 7 dias" className="px-4 pt-4 pb-2 sm:px-6 sm:pt-6">
        <div className="clay-raised mx-auto flex max-w-4xl flex-col gap-4 rounded-3xl border border-[#108A4C]/20 bg-white p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF8F0] text-[#108A4C] sm:h-14 sm:w-14">
            <ShieldCheck className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-extrabold uppercase tracking-[0.04em] text-[#108A4C]">
              Risco Zero · Garantia Blindada de 7 Dias
            </p>
            <h2 className="mt-1 text-lg font-extrabold tracking-tight text-[#0E1442] sm:text-xl">
              Teste 3 modelos hoje no seu Muse grátis — ou 100% do seu dinheiro de volta
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4A4F72]">
              Abra o PDF, copie 3 pedidos prontos e cole no Muse. Se em 7 dias você não sentir que economizou tempo,
              evitou compras ruins ou destravou suas respostas, basta 1 clique na Cakto para receber reembolso integral,
              sem perguntas nem burocracia.
            </p>
          </div>
        </div>
      </section>

      <section id="duvidas" className="px-4 py-8 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-xl font-extrabold tracking-tight text-[#0E1442] sm:text-2xl">
            Dúvidas rápidas
          </h2>
          <div className="mt-4 space-y-2">
            {SHORT_FAQ.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="clay-card overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex min-h-[48px] w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm font-bold text-[#0E1442] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2F3BE8] sm:px-5 sm:text-base"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#2F3BE8] transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen ? (
                    <div
                      id={`${item.id}-panel`}
                      className="border-t border-[#0E1442]/8 px-4 py-3 text-sm leading-relaxed text-[#4A4F72] sm:px-5"
                    >
                      {item.answer}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#0E1442]/10 bg-[#F5F2FB]/70 px-4 py-7 pb-24 sm:px-6 md:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-xs text-[#4A4F72] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-[#0E1442]">
              E-book independente, sem vínculo com a Meta. Muse é marca da Meta Platforms.
            </p>
            <p className="mt-1">2026 Muse na Prática · Todos os direitos reservados</p>
          </div>
          <nav className="flex items-center gap-5" aria-label="Links legais">
            <a href="/privacidade.html" className="py-1.5 font-medium underline underline-offset-4 hover:text-[#2F3BE8]">
              Privacidade
            </a>
            <a href="/termos.html" className="py-1.5 font-medium underline underline-offset-4 hover:text-[#2F3BE8]">
              Termos de Uso
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
};
