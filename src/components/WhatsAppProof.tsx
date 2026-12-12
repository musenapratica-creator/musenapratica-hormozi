import React, { useState } from 'react';
import { CheckCheck, Sparkles } from 'lucide-react';
import { WHATSAPP_PROOFS, type ProofScenario } from '../data/models';
import { Tilt3D } from './Tilt3D';

type WhatsAppProofProps = {
  activeProofId: ProofScenario['id'];
  onSelectProof: (id: ProofScenario['id']) => void;
};

export const WhatsAppProof: React.FC<WhatsAppProofProps> = ({ activeProofId, onSelectProof }) => {
  const [mode, setMode] = useState<'after' | 'before'>('after');

  const scenario = WHATSAPP_PROOFS.find((p) => p.id === activeProofId) ?? WHATSAPP_PROOFS[0];
  const isAfter = mode === 'after';

  return (
    <section
      id="antes-depois"
      className="px-4 py-8 sm:px-6 sm:py-14"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-7 lg:grid-cols-12 lg:gap-12">
        {/* Clean unboxed left control column */}
        <div className="lg:col-span-5">
          <p className="text-xs font-bold text-[#2F3BE8] sm:text-sm">Na prática com o Muse</p>
          <h2 className="text-balance mt-1.5 text-2xl font-extrabold tracking-[-0.04em] text-[#0E1442] sm:text-4xl">
            Mesmo Muse gratuito. Pedido diferente.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4A4F72] sm:text-base">
            Veja como a fórmula do e-book transforma a resposta na hora.
          </p>

          {/* Scenario tabs */}
          <div
            className="mt-5 inline-flex flex-wrap gap-1 rounded-full border border-[#0E1442]/10 bg-white p-1 shadow-xs"
            role="tablist"
            aria-label="Escolher cenário Antes e Depois"
          >
            {WHATSAPP_PROOFS.map((item) => {
              const active = item.id === scenario.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectProof(item.id)}
                  className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F3BE8] ${
                    active ? 'bg-[#2F3BE8] text-white' : 'text-[#4A4F72] hover:text-[#0E1442]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Instant Antes x Depois toggle */}
          <div className="mt-3 grid max-w-[300px] grid-cols-2 gap-1 rounded-full border border-[#0E1442]/10 bg-[#F5F2FB] p-1">
            <button
              type="button"
              onClick={() => setMode('before')}
              aria-pressed={!isAfter}
              className={`min-h-[44px] whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F3BE8] ${
                !isAfter ? 'bg-white text-[#0E1442] shadow-sm' : 'text-[#4A4F72] hover:text-[#0E1442]'
              }`}
            >
              Pedido vago
            </button>
            <button
              type="button"
              onClick={() => setMode('after')}
              aria-pressed={isAfter}
              className={`min-h-[44px] whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F3BE8] ${
                isAfter
                  ? 'bg-[#2F3BE8] text-white shadow-[0_6px_14px_rgba(47,59,232,0.22)]'
                  : 'text-[#4A4F72] hover:text-[#0E1442]'
              }`}
            >
              Com a fórmula
            </button>
          </div>

          <p className="mt-4 text-xs font-semibold text-[#4A4F72] sm:text-sm">
            {isAfter
              ? scenario.afterBadge
              : 'Pedido vago obriga o Muse a adivinhar e gasta seu limite gratuito.'}
          </p>
        </div>

        {/* Right 3D Smartphone Frame (Focal visual anchor) */}
        <div className="lg:col-span-7">
          <Tilt3D intensity={5} className="mx-auto max-w-[420px]">
            <div className="phone-3d-frame rounded-[2rem] border-[6px] border-[#FFFFFF] bg-[#EFEAE2] p-2 sm:rounded-[2.25rem] sm:p-3">
              {/* Minimal header bar */}
              <div className="flex items-center justify-between rounded-t-[1.35rem] bg-[#FFFFFF] px-3.5 py-2.5 shadow-xs sm:rounded-t-[1.5rem] sm:px-4 sm:py-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2F3BE8] to-[#7C5CFF] text-xs font-bold text-white">
                    M
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#0E1442]">{scenario.channelHint}</p>
                    <p className="text-[11px] font-medium text-[#4A4F72]">
                      {isAfter ? 'Fórmula de 4 partes' : 'Pedido genérico'}
                    </p>
                  </div>
                </div>
                <span className="font-mono-tabular text-[11px] font-semibold text-[#4A4F72]">
                  {isAfter ? '14:14' : '14:12'}
                </span>
              </div>

              {/* Chat Thread */}
              <div className="space-y-2.5 px-2 py-3.5 sm:space-y-3 sm:px-3 sm:py-5">
                <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-[#D9FDD3] px-3 py-2 text-[13px] leading-snug text-[#0E1442] shadow-xs sm:px-3.5 sm:py-2.5 sm:text-sm">
                  <p>{isAfter ? scenario.afterPrompt : scenario.beforePrompt}</p>
                  <div className="mt-1 flex items-center justify-end gap-1 font-mono-tabular text-[10px] text-[#4A4F72]">
                    <span>{isAfter ? '14:14' : '14:12'}</span>
                    <CheckCheck className="h-3.5 w-3.5 text-[#2F3BE8]" aria-hidden="true" />
                  </div>
                </div>

                <div className="mr-auto max-w-[92%] rounded-2xl rounded-tl-sm bg-white px-3 py-2.5 text-[13px] leading-relaxed text-[#0E1442] shadow-xs sm:px-3.5 sm:py-3 sm:text-sm">
                  <p className="mb-1 text-[11px] font-bold text-[#2F3BE8]">Muse</p>
                  {isAfter ? (
                    <div className="space-y-1 font-medium">
                      {scenario.afterLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[#4A4F72]">{scenario.beforeReply}</p>
                  )}
                  <span className="mt-1 block text-right font-mono-tabular text-[10px] text-[#4A4F72]">
                    {isAfter ? '14:14' : '14:12'}
                  </span>
                </div>
              </div>

              <div
                className={`flex items-center justify-center gap-1.5 rounded-b-[1.35rem] px-3.5 py-2.5 text-center text-[11px] font-bold leading-snug sm:rounded-b-[1.5rem] sm:px-4 sm:text-xs ${
                  isAfter ? 'bg-[#2F3BE8] text-white' : 'bg-white/90 text-[#4A4F72]'
                }`}
              >
                {isAfter ? <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : null}
                <span>
                  {isAfter ? scenario.afterBadge : 'Resposta vaga · Você perde tempo filtrando'}
                </span>
              </div>
            </div>
          </Tilt3D>
        </div>
      </div>
    </section>
  );
};
