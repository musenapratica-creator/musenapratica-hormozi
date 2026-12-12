import React, { useState } from 'react';
import { Check, Copy, ArrowRight } from 'lucide-react';
import { CATEGORY_PACKS, type ModelCategory } from '../data/models';
import { Tilt3D } from './Tilt3D';

type ModelsStackProps = {
  selectedCategory: ModelCategory;
  onSelectCategory: (category: ModelCategory) => void;
  checkoutUrl: string;
  onCheckoutClick: () => void;
};

export const ModelsStack: React.FC<ModelsStackProps> = ({
  selectedCategory,
  onSelectCategory,
  checkoutUrl,
  onCheckoutClick,
}) => {
  const [copied, setCopied] = useState(false);

  const activePack = CATEGORY_PACKS.find((p) => p.id === selectedCategory) ?? CATEGORY_PACKS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activePack.samplePrompt);
    } catch {
      // Clipboard fallback ignored
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="modelos"
      className="bg-gradient-to-b from-[#F5F2FB]/40 via-transparent to-transparent px-4 py-8 sm:px-6 sm:py-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-bold text-[#2F3BE8] sm:text-sm">
            Fórmula de 4 partes · 20 modelos
          </p>
          <h2 className="text-balance mt-1.5 text-2xl font-extrabold tracking-[-0.04em] text-[#0E1442] sm:text-4xl">
            Objetivo + Limite + Prazo + Preferências
          </h2>
        </div>

        {/* Mobile-first 1-col horizontal row cards -> 2-col tablet -> 4-col desktop, strictly contained */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {CATEGORY_PACKS.map((pack) => {
            const active = pack.id === activePack.id;
            return (
              <Tilt3D key={pack.id} intensity={5} className="h-full min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(pack.id);
                    setCopied(false);
                  }}
                  aria-pressed={active}
                  className={`flex h-full min-h-[68px] w-full min-w-0 flex-row items-center gap-3.5 overflow-hidden rounded-2xl p-3.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F3BE8] sm:flex-col sm:items-start sm:gap-0 sm:rounded-3xl sm:p-5 ${
                    active
                      ? 'clay-raised ring-2 ring-[#2F3BE8]'
                      : 'clay-card hover:bg-white'
                  }`}
                >
                  <img
                    src={pack.image}
                    alt={pack.imageAlt}
                    width={52}
                    height={52}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 shrink-0 object-contain drop-shadow-[0_8px_10px_rgba(77,67,116,0.14)] sm:h-14 sm:w-14"
                  />
                  <div className="min-w-0 flex-1 sm:mt-3 sm:w-full">
                    <h3 className="truncate text-sm font-bold text-[#0E1442] sm:text-base lg:text-lg">
                      {pack.label}
                    </h3>
                    <p className="mt-0.5 text-xs leading-snug text-[#4A4F72] sm:mt-1 sm:text-sm">
                      {pack.shortDesc}
                    </p>
                  </div>
                </button>
              </Tilt3D>
            );
          })}
        </div>

        {/* Clean Single-Elevation Preview Drawer */}
        <div className="clay-raised mt-5 grid min-w-0 gap-5 overflow-hidden rounded-3xl p-4 sm:mt-6 sm:gap-6 sm:p-7 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-5">
            <p className="text-xs font-bold text-[#2F3BE8]">
              {activePack.chapterTag} · {activePack.label}
            </p>
            <ul className="mt-3 grid gap-1.5 text-xs font-medium text-[#0E1442] sm:grid-cols-2 sm:text-sm lg:grid-cols-1">
              {activePack.includedModels.map((item) => (
                <li key={item} className="truncate">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 border-t border-[#0E1442]/8 pt-4 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
            <div className="flex items-center justify-between gap-2">
              <p className="min-w-0 truncate text-xs font-bold text-[#0E1442] sm:text-sm">
                {activePack.sampleTitle}
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#F5F2FB] px-3.5 py-1.5 text-xs font-bold text-[#2F3BE8] transition-colors hover:bg-[#2F3BE8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F3BE8]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4A4F72] break-words">
              “{activePack.samplePrompt}”
            </p>
            <div className="mt-3.5 flex justify-end">
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="models"
                onClick={onCheckoutClick}
                className="inline-flex min-h-[36px] items-center gap-1 text-xs font-bold text-[#2F3BE8] hover:underline"
              >
                <span>Desbloquear os 20 modelos</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
