import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Square, Volume2 } from 'lucide-react';
import { ASSETS, CHAPTERS, GRAMMAR_RULES } from '../data/grammarData';
import type { AppView, ChapterKey, GrammarRule } from '../types/grammar';

interface CheatSheetViewProps {
  masteredLevels: number[];
  speakingId: string | null;
  onSpeak: (id: string, text: string) => void;
  onStopSpeaking: () => void;
  onNavigate: (view: AppView, level?: number) => void;
}

export function CheatSheetView({
  masteredLevels,
  speakingId,
  onSpeak,
  onStopSpeaking,
  onNavigate,
}: CheatSheetViewProps) {
  const [filter, setFilter] = useState<'all' | ChapterKey>('all');

  const filteredRules: GrammarRule[] =
    filter === 'all'
      ? GRAMMAR_RULES
      : GRAMMAR_RULES.filter((r) => r.chapter === filter);

  const isSpeakingAll = speakingId === 'all-rules';

  const handleListenAll = () => {
    if (isSpeakingAll) {
      onStopSpeaking();
      return;
    }
    const summary = filteredRules
      .map((r) => `Level ${r.n}, ${r.title}: ${r.rule} Example: ${r.example}`)
      .join(' ');
    onSpeak('all-rules', summary);
  };

  return (
    <div className="flex flex-col gap-10 sm:gap-12">
      {/* Hero Banner */}
      <section
        aria-labelledby="cheat-sheet-heading"
        className="comic-card rounded-lg bg-gold-container text-on-gold-container p-5 sm:p-6 flex flex-wrap items-center justify-between gap-5 sm:gap-6"
      >
        <div className="flex items-center gap-4 sm:gap-6 max-w-2xl">
          <div className="w-16 h-16 rounded-full border-2 border-comic-ink overflow-hidden shrink-0 bg-light-surface-container-lowest">
            <img
              src={ASSETS.ugAvatar}
              alt="Ug holding a stone tablet"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="self-start font-label text-[13px] px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-on-surface border-2 border-comic-ink">
              All 10 Rules • Quick Review
            </span>
            <h1
              id="cheat-sheet-heading"
              className="font-display text-[36px] sm:text-[44px] leading-[1.12] text-on-gold-container text-balance"
            >
              Grammar Cheat Sheet
            </h1>
            <p className="font-body text-[15px] sm:text-[16px] leading-relaxed text-on-gold-container text-pretty">
              &ldquo;One stone tablet for every rule! Check the formula, read Ug&apos;s example, or tap a speaker to listen.&rdquo;
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={handleListenAll}
            className={`comic-btn-lg inline-flex items-center justify-center gap-2 min-h-[44px] px-5 sm:px-6 py-2 rounded-md whitespace-nowrap shrink-0 ${
              isSpeakingAll
                ? 'bg-light-tertiary-container text-light-on-tertiary'
                : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
            }`}
          >
            {isSpeakingAll ? (
              <Square className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
            ) : (
              <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            )}
            <span className="font-label text-[15px]">
              {isSpeakingAll ? 'Stop reading' : `Listen to all ${filteredRules.length}`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="comic-btn inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-label text-[15px] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            <span>Back to Map</span>
          </button>
        </div>
      </section>

      {/* Chapter Filter Bar */}
      <section aria-label="Filter rules by chapter" className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`comic-btn min-h-[44px] px-4 py-1.5 rounded-full font-label text-[13px] whitespace-nowrap shrink-0 ${
              filter === 'all'
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
            }`}
          >
            All 10 Rules
          </button>

          {CHAPTERS.map((ch) => (
            <button
              key={ch.key}
              type="button"
              onClick={() => setFilter(ch.key)}
              className={`comic-btn min-h-[44px] px-4 py-1.5 rounded-full font-label text-[13px] whitespace-nowrap shrink-0 ${
                filter === ch.key
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              {ch.filterLabel}
            </button>
          ))}
        </div>

        <span className="font-label text-[13px] text-light-on-surface-variant tabular-nums whitespace-nowrap">
          Showing {filteredRules.length} of 10 rules
        </span>
      </section>

      {/* 10 Rules Grid */}
      <section
        aria-label="10 Grammar Rules"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
      >
        {filteredRules.map((rule) => {
          const ruleSpeakId = `rule-${rule.n}`;
          const isSpeaking = speakingId === ruleSpeakId;
          const isMastered = masteredLevels.includes(rule.n);
          const speakPhrase = `Level ${rule.n}: ${rule.title}. ${rule.rule} Example: ${rule.example}`;

          return (
            <article
              key={rule.n}
              className="comic-card h-full rounded-lg bg-light-surface-container-lowest text-light-on-surface p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center flex-wrap gap-1.5">
                    <span className="font-label text-[13px] px-2.5 py-0.5 rounded-full bg-gold-container text-on-gold-container border border-comic-ink">
                      Level {rule.n}
                    </span>
                    <span
                      className={`font-label text-[13px] px-2.5 py-0.5 rounded-full border border-comic-ink ${rule.badgeClasses}`}
                    >
                      {rule.chapterLabel}
                    </span>
                    {isMastered && (
                      <span
                        title="Quiz mastered"
                        className="inline-flex items-center gap-1 font-label text-[12px] text-success px-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        Mastered
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    aria-label={isSpeaking ? `Stop reading Level ${rule.n}` : `Listen to Level ${rule.n}`}
                    onClick={() => (isSpeaking ? onStopSpeaking() : onSpeak(ruleSpeakId, speakPhrase))}
                    className={`inline-flex items-center justify-center w-[44px] h-[44px] rounded-full border-2 border-comic-ink shrink-0 transition-colors ${
                      isSpeaking
                        ? 'bg-light-primary text-light-on-primary shadow-[2px_2px_0px_#1A1B23]'
                        : 'bg-light-surface-container-low text-light-primary hover:bg-light-surface-container'
                    }`}
                  >
                    {isSpeaking ? (
                      <Square className="w-4 h-4 fill-current" aria-hidden="true" />
                    ) : (
                      <Volume2 className="w-5 h-5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <h2 className="font-title text-[20px] leading-snug text-light-on-surface">
                  {rule.title}
                </h2>

                <div className="rounded-md bg-light-surface-container-low border-2 border-comic-ink px-4 py-2 overflow-x-auto">
                  <code className="font-mono font-bold text-[15px] text-light-primary whitespace-nowrap">
                    {rule.formula}
                  </code>
                </div>

                <p className="font-body text-[15px] sm:text-[16px] leading-relaxed text-light-on-surface-variant text-pretty">
                  {rule.rule}
                </p>

                <p className="font-body text-[15px] sm:text-[16px] leading-relaxed text-light-on-surface text-pretty">
                  <strong className="font-bold">Example:</strong> &ldquo;{rule.example}&rdquo;
                </p>

                <p className="font-label text-[13px] leading-snug text-light-tertiary">
                  {rule.tip}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t-2 border-light-surface-container">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('comic', rule.n)}
                    className="comic-btn inline-flex items-center justify-center min-h-[44px] px-4 py-1.5 rounded-md bg-light-surface-container-low text-light-on-surface font-label text-[13px] hover:bg-light-surface-container whitespace-nowrap shrink-0"
                  >
                    Comic
                  </button>
                  {rule.hasIrregularVerbs && (
                    <button
                      type="button"
                      onClick={() => onNavigate('verbs', rule.n)}
                      className="comic-btn inline-flex items-center justify-center min-h-[44px] px-3.5 py-1.5 rounded-md bg-gold-container text-on-gold-container font-label text-[13px] hover:bg-gold whitespace-nowrap shrink-0"
                    >
                      V2 / V3 Verbs
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('write', rule.n)}
                  className="comic-btn inline-flex items-center justify-center min-h-[44px] px-4 py-1.5 rounded-md bg-light-primary text-light-on-primary font-label text-[13px] hover:bg-light-primary-container whitespace-nowrap shrink-0"
                >
                  Write + AI
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
