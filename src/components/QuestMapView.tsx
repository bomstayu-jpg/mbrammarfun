import { BookOpen, CheckCircle2, ListChecks, PenTool, Star } from 'lucide-react';
import { CHAPTERS, GRAMMAR_RULES } from '../data/grammarData';
import type { AppView } from '../types/grammar';

interface QuestMapViewProps {
  points: number;
  masteredLevels: number[];
  masteredVerbsCount: number;
  totalVerbsCount: number;
  onNavigate: (view: AppView, level?: number) => void;
}

export function QuestMapView({
  points,
  masteredLevels,
  masteredVerbsCount,
  totalVerbsCount,
  onNavigate,
}: QuestMapViewProps) {
  const masteredCount = masteredLevels.length;
  const progressPct = Math.round((masteredCount / GRAMMAR_RULES.length) * 100);

  return (
    <div className="flex flex-col gap-10">
      {/* Map Hero Summary */}
      <section className="comic-card rounded-lg bg-light-surface-container-lowest p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1 max-w-2xl">
            <span className="self-start font-label text-[13px] px-3 py-1 rounded-full bg-gold-container text-on-gold-container border-2 border-comic-ink">
              3 Chapters • 10 Levels
            </span>
            <h1 className="font-display text-[36px] sm:text-[42px] leading-tight text-light-on-surface text-balance">
              Ug&apos;s Grammar Quest Map
            </h1>
            <p className="font-body text-[15px] sm:text-[16px] text-light-on-surface-variant">
              Start in the sunny Easy Cave, trek through the Forest, and conquer Past Perfect at Mountain Peak.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('cheat-sheet')}
              className="comic-btn inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-gold-container text-on-gold-container font-label text-[14px] hover:bg-gold whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              Cheat Sheet
            </button>
            <button
              type="button"
              onClick={() => onNavigate('verbs')}
              className="comic-btn inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-[14px] hover:bg-light-primary-container whitespace-nowrap"
            >
              <ListChecks className="w-4 h-4 shrink-0" aria-hidden="true" />
              Irregular Verbs ({masteredVerbsCount}/{totalVerbsCount})
            </button>
          </div>
        </div>

        {/* Quest Progress Bar */}
        <div className="flex flex-col gap-2 pt-3 border-t-2 border-light-surface-container">
          <div className="flex flex-wrap items-center justify-between gap-2 font-label text-[13px]">
            <span className="text-light-on-surface tabular-nums">
              {masteredCount} of 10 levels mastered ({progressPct}%)
            </span>
            <span className="inline-flex items-center gap-1 text-on-gold-container tabular-nums">
              <Star className="w-4 h-4 fill-gold text-comic-ink" aria-hidden="true" />
              {points} Stone Points earned
            </span>
          </div>
          <div className="w-full h-4 rounded-full bg-light-surface-container border-2 border-comic-ink overflow-hidden">
            <div
              className="h-full bg-gold transition-transform duration-300 origin-left"
              style={{ width: `${Math.max(progressPct, masteredCount > 0 ? 6 : 0)}%` }}
            />
          </div>
        </div>
      </section>

      {/* Chapter Trail Cards */}
      <div className="flex flex-col gap-10">
        {CHAPTERS.map((chapter) => {
          const rules = GRAMMAR_RULES.filter((r) => r.chapter === chapter.key);
          const chapterDone = rules.filter((r) => masteredLevels.includes(r.n)).length;

          return (
            <section
              key={chapter.key}
              className="comic-card rounded-lg bg-light-surface-container-lowest overflow-hidden"
            >
              {/* Chapter Illustrated Banner */}
              <div className="relative h-48 sm:h-56 w-full border-b-2 border-comic-ink overflow-hidden bg-light-surface-container">
                <img
                  src={chapter.image}
                  alt={chapter.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1B23]/85 via-[#1A1B23]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <span className={`inline-block font-label text-[12px] px-2.5 py-0.5 rounded-full border border-comic-ink mb-2 ${chapter.accentBg} ${chapter.accentText}`}>
                      {chapter.rangeLabel} • {chapterDone}/{rules.length} mastered
                    </span>
                    <h2 className="font-display text-[30px] sm:text-[36px] leading-none text-white">
                      {chapter.title}
                    </h2>
                    <p className="font-body text-[14px] sm:text-[15px] text-white/90 mt-1">
                      {chapter.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Levels in Chapter */}
              <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {rules.map((rule) => {
                  const isMastered = masteredLevels.includes(rule.n);
                  return (
                    <div
                      key={rule.n}
                      className="rounded-lg border-2 border-comic-ink bg-light-surface-container-low p-4 flex flex-col justify-between gap-4 shadow-[2px_2px_0px_#1A1B23]"
                    >
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-[13px] px-2.5 py-0.5 rounded-full bg-gold-container text-on-gold-container border border-comic-ink">
                            Level {rule.n}
                          </span>
                          {isMastered ? (
                            <span className="inline-flex items-center gap-1 font-label text-[12px] text-success">
                              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                              Mastered
                            </span>
                          ) : (
                            <span className="font-label text-[12px] text-light-on-surface-variant">
                              {rule.chapterLabel}
                            </span>
                          )}
                        </div>
                        <h3 className="font-title text-[18px] leading-snug text-light-on-surface">
                          {rule.title}
                        </h3>
                        <code className="font-mono font-bold text-[13px] text-light-primary">
                          {rule.formula}
                        </code>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onNavigate('comic', rule.n)}
                          className="comic-btn flex-1 min-h-[42px] px-3 py-1.5 rounded-md bg-light-surface-container-lowest text-light-on-surface font-label text-[13px] hover:bg-light-surface-container whitespace-nowrap"
                        >
                          Comic
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate('write', rule.n)}
                          className="comic-btn flex-1 min-h-[42px] px-3 py-1.5 rounded-md bg-light-primary text-light-on-primary font-label text-[13px] hover:bg-light-primary-container inline-flex items-center justify-center gap-1 whitespace-nowrap"
                        >
                          <PenTool className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          Write
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
