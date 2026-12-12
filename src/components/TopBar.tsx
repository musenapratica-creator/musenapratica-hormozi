import React from 'react';
import { ArrowRight } from 'lucide-react';

type TopBarProps = {
  checkoutUrl: string;
  onCheckoutClick: () => void;
};

export const TopBar: React.FC<TopBarProps> = ({ checkoutUrl, onCheckoutClick }) => {
  return (
    <header className="border-b border-[#0E1442]/8 bg-[#FBF9FD]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 sm:py-3.5 lg:gap-8">
        <a
          href="#topo"
          className="whitespace-nowrap shrink-0 text-base font-extrabold tracking-tight text-[#0E1442] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F3BE8] sm:text-lg"
        >
          Muse na Prática
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#4A4F72]"
        >
          <a
            href="#modelos"
            className="whitespace-nowrap shrink-0 py-2 transition-colors duration-150 hover:text-[#2F3BE8] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F3BE8]"
          >
            Modelos
          </a>
          <a
            href="#antes-depois"
            className="whitespace-nowrap shrink-0 py-2 transition-colors duration-150 hover:text-[#2F3BE8] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F3BE8]"
          >
            Comparativo
          </a>
          <a
            href="#oferta"
            className="whitespace-nowrap shrink-0 py-2 transition-colors duration-150 hover:text-[#2F3BE8] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F3BE8]"
          >
            Oferta
          </a>
          <a
            href="#duvidas"
            className="whitespace-nowrap shrink-0 py-2 transition-colors duration-150 hover:text-[#2F3BE8] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F3BE8]"
          >
            Dúvidas
          </a>
        </nav>

        <div className="shrink-0">
          <a
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="header"
            onClick={onCheckoutClick}
            className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full bg-[#2F3BE8] px-4 py-2 text-xs font-bold text-white shadow-[0_8px_20px_rgba(47,59,232,0.2)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#2733D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F3BE8] sm:px-5 sm:text-sm"
          >
            <span>Adquirir</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
};
