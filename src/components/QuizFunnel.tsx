import React, { useEffect, useState } from 'react';
import {
  buildBridgeText,
  QUIZ_MEDIA,
  QUIZ_QUESTIONS,
  QUIZ_RESULT_PROFILES,
  type QuizAnswers,
  type QuizObjective,
} from '../data/quiz';
import { trackCustomPixelEvent, trackPixelEvent, type PixelWindow } from '../lib/pixel';

type QuizScreen = 'intro' | 'question' | 'analyzing' | 'result';

type QuizFunnelProps = {
  onCompleteToLp: (answers: QuizAnswers) => void;
  consentPending: boolean;
};

const ANALYZE_STEPS = [
  'Identificando onde você perde tempo hoje',
  'Calculando o custo do seu gargalo atual',
  'Liberando seu diagnóstico e exemplo prático',
];

export const QuizFunnel: React.FC<QuizFunnelProps> = ({ onCompleteToLp, consentPending }) => {
  const [screen, setScreen] = useState<QuizScreen>('intro');
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [doneChecks, setDoneChecks] = useState(0);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // Staggered analyzing animation before switching to Result screen
  useEffect(() => {
    if (screen !== 'analyzing') return;

    setDoneChecks(0);
    const timers: number[] = [];

    ANALYZE_STEPS.forEach((_, idx) => {
      timers.push(
        window.setTimeout(() => {
          setDoneChecks(idx + 1);
        }, 550 * (idx + 1)),
      );
    });

    timers.push(
      window.setTimeout(() => {
        const objective = answers.objetivo ?? 'vender';
        const profile = QUIZ_RESULT_PROFILES[objective];
        trackPixelEvent('ViewContent', window as PixelWindow, {
          content_name: profile.badge,
          perfil: objective,
        });
        setScreen('result');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 2200),
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [screen, answers.objetivo]);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const activeQuestion = QUIZ_QUESTIONS[stepIndex];

  const progressPercent =
    screen === 'intro'
      ? 0
      : screen === 'question'
        ? Math.round(((stepIndex + 1) / totalQuestions) * 85)
        : screen === 'analyzing'
          ? 95
          : 100;

  const badgeText =
    screen === 'intro'
      ? '40 seg'
      : screen === 'question'
        ? `${stepIndex + 1} de ${totalQuestions}`
        : screen === 'analyzing'
          ? 'Analisando'
          : 'Diagnóstico';

  const handleStart = () => {
    trackCustomPixelEvent('QuizStart', window as PixelWindow, {});
    setStepIndex(0);
    setScreen('question');
  };

  const handleSelectOption = (value: string) => {
    const qId = activeQuestion.id;
    const nextAnswers: QuizAnswers = {
      ...answers,
      [qId]: value,
    };
    setAnswers(nextAnswers);
    trackCustomPixelEvent('QuizStep', window as PixelWindow, {
      step: stepIndex + 1,
      question: qId,
      answer: value,
    });

    window.setTimeout(() => {
      if (stepIndex + 1 < totalQuestions) {
        setStepIndex((prev) => prev + 1);
      } else {
        setScreen('analyzing');
      }
    }, 180);
  };

  const objectiveKey: QuizObjective = answers.objetivo ?? 'vender';
  const resultProfile = QUIZ_RESULT_PROFILES[objectiveKey] ?? QUIZ_RESULT_PROFILES.vender;
  const questionTitle =
    typeof activeQuestion.title === 'function'
      ? activeQuestion.title(answers)
      : activeQuestion.title;

  return (
    <div
      data-testid="quiz-funnel"
      className={`min-h-dvh font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#14112E] antialiased bg-[radial-gradient(circle_at_15%_10%,rgba(91,46,232,0.1)_0%,transparent_45%),radial-gradient(circle_at_85%_90%,rgba(255,210,63,0.18)_0%,transparent_40%),#F5F0FF] ${
        consentPending ? 'pb-28 sm:pb-12' : 'pb-10'
      }`}
    >
      <main className="mx-auto flex min-h-dvh w-full max-w-[520px] flex-col px-4 pt-4">
        {/* Topbar */}
        <header className="flex items-center justify-between gap-3 px-0.5 pt-1 pb-4">
          <div className="inline-flex items-center gap-2 text-sm font-bold tracking-[-0.01em] text-[#14112E]">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-[#5B2EE8] shadow-[0_0_0_4px_rgba(91,46,232,0.08)]"
            />
            <span>Muse na Prática</span>
          </div>
          <div
            data-testid="quiz-step-badge"
            className="tabular-nums rounded-full border border-[#14112E]/9 bg-white/75 px-3 py-1 text-[13px] font-semibold text-[#4B4668]"
          >
            {badgeText}
          </div>
        </header>

        {/* Progress track */}
        <div className="mb-4.5 h-[7px] w-full overflow-hidden rounded-full bg-[#5B2EE8]/12" aria-hidden="true">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#5B2EE8] to-[#7D56F7] transition-[width] duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Main Quiz Card */}
        <section
          aria-live="polite"
          className="rounded-[24px] border border-white/90 bg-white px-4.5 py-5.5 shadow-[0_1px_2px_rgba(20,17,46,0.04),0_10px_28px_-8px_rgba(91,46,232,0.14)] sm:px-6 sm:py-7"
        >
          {/* TELA 0: ENTRADA */}
          {screen === 'intro' ? (
            <div className="animate-hero-swap">
              <span className="mb-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#FFD23F] px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.05em] text-[#14112E]">
                Diagnóstico gratuito • 5 perguntas
              </span>

              <h1 className="text-balance mb-3 text-[1.5rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#14112E] sm:text-[1.95rem]">
                Descubra em 40s quanto dinheiro e tempo você está{' '}
                <mark className="bg-[linear-gradient(180deg,transparent_58%,rgba(255,210,63,0.75)_58%)] px-1 text-inherit">
                  deixando na mesa
                </mark>{' '}
                por pedir errado para a IA
              </h1>

              <p className="mb-4.5 text-base leading-relaxed text-[#4B4668]">
                O Muse já está grátis no seu Instagram, WhatsApp e app da Meta AI. Responda 5 toques rápidos para ver
                onde você trava e copiar <strong>1 modelo pronto grátis</strong> para o seu caso.
              </p>

              <div className="mb-5 flex items-center gap-3 rounded-2xl border border-[#14112E]/9 bg-[#FAF8FF] p-3">
                <img
                  src={QUIZ_MEDIA.avatar}
                  alt="Avatar Muse na Prática"
                  width={56}
                  height={56}
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 shrink-0 rounded-xl object-cover outline-1 outline-black/8"
                />
                <div className="text-sm leading-snug text-[#4B4668]">
                  <strong className="mb-0.5 block text-[#14112E]">Sem digitar nada e sem cadastro</strong>
                  <span>Resultado imediato com diagnóstico personalizado para o seu objetivo.</span>
                </div>
              </div>

              <button
                type="button"
                id="btn-start"
                onClick={handleStart}
                className="inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#5B2EE8] px-5 py-3.5 text-base font-extrabold tracking-[-0.01em] text-white shadow-[0_2px_6px_rgba(91,46,232,0.24),0_8px_20px_-4px_rgba(91,46,232,0.32)] transition-[transform,background-color] duration-150 hover:bg-[#4820C7] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B2EE8]"
              >
                Começar meu diagnóstico →
              </button>

              <div className="mt-3.5 flex flex-wrap gap-x-3.5 gap-y-2 text-[13px] font-semibold text-[#6E688A]">
                <span>✓ Grátis</span>
                <span>✓ 5 perguntas</span>
                <span>✓ Resultado na hora</span>
              </div>
            </div>
          ) : null}

          {/* TELAS 1–5: PERGUNTAS */}
          {screen === 'question' ? (
            <div key={activeQuestion.id} className="animate-hero-swap">
              <div className="tabular-nums mb-2 text-xs font-bold uppercase tracking-[0.05em] text-[#5B2EE8]">
                Pergunta {stepIndex + 1} de {totalQuestions}
              </div>
              <h2 className="text-balance mb-2 text-[1.3125rem] font-extrabold leading-[1.24] tracking-[-0.02em] text-[#14112E]">
                {questionTitle}
              </h2>
              <p className="mb-4.5 text-sm text-[#4B4668]">{activeQuestion.hint}</p>

              <div className="flex flex-col gap-2.5">
                {activeQuestion.options.map((opt) => {
                  const selected = answers[activeQuestion.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleSelectOption(opt.value)}
                      className={`flex min-h-[56px] w-full cursor-pointer items-center gap-3 rounded-2xl border-[1.5px] px-4 py-3.5 text-left text-[15px] font-semibold leading-snug transition-all duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B2EE8] ${
                        selected
                          ? 'border-[#5B2EE8] bg-[#5B2EE8]/8 text-[#14112E] shadow-[0_0_0_3px_rgba(91,46,232,0.12)]'
                          : 'border-[#14112E]/9 bg-white text-[#14112E] hover:border-[#5B2EE8]/25 hover:bg-[#FAF8FF]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[10px] text-base ${
                          selected ? 'bg-[#5B2EE8] text-white' : 'bg-[#F5F0FF] text-[#5B2EE8]'
                        }`}
                      >
                        {opt.icon}
                      </span>
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {stepIndex > 0 ? (
                <button
                  type="button"
                  onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                  className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 px-1 py-2 text-sm font-semibold text-[#6E688A] hover:text-[#14112E]"
                >
                  ← Voltar
                </button>
              ) : null}
            </div>
          ) : null}

          {/* TELA 6: ANALISANDO */}
          {screen === 'analyzing' ? (
            <div className="py-3.5 text-center">
              <div
                aria-hidden="true"
                className="mx-auto mb-4 h-11 w-11 animate-spin rounded-full border-[3.5px] border-[#5B2EE8]/16 border-t-[#5B2EE8]"
              />
              <h2 className="text-balance mb-2 text-[1.3125rem] font-extrabold leading-[1.24] text-[#14112E]">
                Cruzando suas respostas…
              </h2>
              <p className="text-sm text-[#4B4668]">Montando seu diagnóstico personalizado sem enrolação.</p>

              <ul className="mt-4.5 flex flex-col gap-2.5 text-left">
                {ANALYZE_STEPS.map((label, idx) => {
                  const done = doneChecks > idx;
                  return (
                    <li
                      key={label}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                        done ? 'bg-[#EAF8F0] text-[#108A4C]' : 'bg-[#FAF8FF] text-[#6E688A]'
                      }`}
                    >
                      <span aria-hidden="true">{done ? '✓' : '○'}</span>
                      <span>{label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}

          {/* TELA 7: DIAGNÓSTICO + PONTE + VSL + PONTE PARA LP */}
          {screen === 'result' ? (
            <div className="animate-hero-swap">
              <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#5B2EE8]/8 px-3 py-1.5 text-[13px] font-extrabold text-[#5B2EE8]">
                {resultProfile.badge}
              </div>

              <h2 className="text-balance mb-3 text-[1.5rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#14112E] sm:text-[1.85rem]">
                {resultProfile.title}
              </h2>

              <div className="my-3.5 rounded-2xl border border-[#14112E]/9 bg-[#FAF8FF] p-4 text-[15px] leading-relaxed text-[#4B4668]">
                <p>{resultProfile.diagnosis(answers)}</p>
              </div>

              <div className="my-4 rounded-2xl border border-[#5B2EE8]/22 bg-[linear-gradient(135deg,rgba(91,46,232,0.08),rgba(255,210,63,0.16))] p-4">
                <h3 className="mb-1.5 text-base font-extrabold text-[#14112E]">
                  Por que você se identificou com o anúncio?
                </h3>
                <p className="text-[15px] leading-relaxed text-[#4B4668]">
                  {buildBridgeText(resultProfile, answers)}
                </p>
              </div>

              {/* VSL SLOT (assets/vsl_atualizado.mp4 -> /assets/aistudio/vsl_atualizado_75aa6741.mp4) */}
              <div className="my-4.5 overflow-hidden rounded-2xl border-[1.5px] border-[#5B2EE8]/22 bg-[#14112E] text-white">
                <div className="flex items-center justify-between gap-2 bg-white/6 px-3.5 py-2.5 text-[13px] font-bold">
                  <span>Veja na prática em 31s antes de liberar o guia</span>
                  <span className="shrink-0 rounded-full bg-[#FFD23F] px-2 py-0.5 text-[11px] font-extrabold uppercase text-[#14112E]">
                    31s • Com som
                  </span>
                </div>
                <div className="relative mx-auto flex aspect-[9/16] max-h-[76vh] w-full max-w-[390px] items-center justify-center overflow-hidden bg-[#090514]">
                  <video
                    data-testid="quiz-vsl-video"
                    src={QUIZ_MEDIA.vslVideo}
                    controls
                    playsInline
                    preload="metadata"
                    className="block h-full w-full bg-[#090514] object-contain"
                  />
                </div>
              </div>

              {/* Promessa cumprida: Modelo #1 Grátis pronto para copiar */}
              <div className="my-4.5 rounded-2xl border-[1.5px] border-[#108A4C]/28 bg-[#EAF8F0] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-[0.04em] text-[#108A4C]">
                    {resultProfile.freePromptTitle}
                  </span>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(resultProfile.freePrompt);
                      } catch {
                        // Clipboard fallback ignored
                      }
                      setCopiedPrompt(true);
                      window.setTimeout(() => setCopiedPrompt(false), 1800);
                    }}
                    className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center rounded-full bg-[#108A4C] px-3 py-1 text-xs font-extrabold text-white transition-colors hover:bg-[#0D723E]"
                  >
                    {copiedPrompt ? '✓ Copiado' : 'Copiar modelo'}
                  </button>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed font-medium text-[#14112E]">
                  “{resultProfile.freePrompt}”
                </p>
                <p className="mt-2 text-xs font-semibold text-[#108A4C]">
                  Este é 1 dos 20 modelos prontos do guia. Troque só o que está entre [colchetes] e cole no Muse grátis.
                </p>
              </div>

              {/* Micro-prova Antes x Depois */}
              <div className="my-4.5 grid grid-cols-1 gap-2.5">
                <div className="rounded-[14px] border border-[#C63636]/18 bg-[#FDF0F0] p-3.5 text-sm">
                  <span className="mb-1 block text-xs font-extrabold uppercase tracking-[0.04em] text-[#C63636]">
                    Como a maioria pede (resposta genérica)
                  </span>
                  <span className="text-[#14112E]">{resultProfile.bad}</span>
                </div>
                <div className="rounded-[14px] border border-[#108A4C]/22 bg-[#EAF8F0] p-3.5 text-sm">
                  <span className="mb-1 block text-xs font-extrabold uppercase tracking-[0.04em] text-[#108A4C]">
                    Com a estrutura certa (pronto para usar)
                  </span>
                  <span className="text-[#14112E]">{resultProfile.good}</span>
                </div>
              </div>

              {/* Âncora de Valor Hormozi usando a própria resposta do lead */}
              <div className="mb-4 rounded-2xl border border-[#5B2EE8]/18 bg-[#FAF8FF] p-3.5 text-center text-sm leading-snug text-[#4B4668]">
                Você estimou que resolver isso vale{' '}
                <strong className="text-[#14112E]">{answers.valor || 'de R$ 100 a R$ 500/mês'}</strong>. O pacote
                completo com os 20 modelos + bônus custa <strong className="text-[#5B2EE8]">R$ 37,90 uma única vez</strong>.
              </div>

              <button
                type="button"
                id="btn-to-lp"
                onClick={() => onCompleteToLp(answers)}
                className="inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#5B2EE8] px-5 py-3.5 text-base font-extrabold tracking-[-0.01em] text-white shadow-[0_2px_6px_rgba(91,46,232,0.24),0_8px_20px_-4px_rgba(91,46,232,0.32)] transition-[transform,background-color] duration-150 hover:bg-[#4820C7] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B2EE8]"
              >
                Ver os 20 modelos e liberar por R$ 37,90 →
              </button>

              <div className="mt-3 flex flex-wrap justify-center gap-x-3.5 gap-y-2 text-[13px] font-semibold text-[#6E688A]">
                <span>✓ Acesso imediato</span>
                <span>✓ Pagamento único</span>
                <span>✓ Garantia blindada 7 dias</span>
              </div>
            </div>
          ) : null}
        </section>

        <footer className="mt-5.5 text-center text-xs leading-relaxed text-[#6E688A]">
          Material independente • Avatar criado com IA • Muse é marca da Meta Platforms.
          <br />
          Este diagnóstico usa apenas suas respostas para personalizar a recomendação.
        </footer>
      </main>
    </div>
  );
};
