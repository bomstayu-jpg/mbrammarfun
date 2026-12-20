import { BookOpen, Check, Gauge, Map as MapIcon, Star } from 'lucide-react';
import { ASSETS, GRAMMAR_RULES } from '../data/grammarData';
import type { AppView } from '../types/grammar';

interface AppHeaderProps {
  activeView: AppView;
  activeLevel: number;
  points: number;
  masteredLevels: number[];
  speechRate: number;
  onToggleSpeed: () => void;
  onSelectView: (view: AppView, level?: number) => void;
}

export function AppHeader({
  activeView,
  activeLevel,
  points,
  masteredLevels,
  speechRate,
  onToggleSpeed,
  onSelectView,
}: AppHeaderProps) {
  const isSlow = speechRate < 1;

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b-2 border-comic-ink">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onSelectView('cheat-sheet')}
          className="flex items-center gap-3 sm:gap-4 text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-md"
        >
          <div className="w-12 h-12 rounded-full border-2 border-comic-ink shadow-[2px_2px_0px_#1A1B23] overflow-hidden shrink-0 bg-gold-container flex items-center justify-center">
            <img
              src={ASSETS.ugAvatar}
              alt="Ug the Caveman mascot"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-[24px] sm:text-[26px] leading-none text-light-on-surface tracking-tight">
              Ug&apos;s Grammar Quest
            </span>
            <span className="font-label text-[12px] sm:text-[13px] text-light-on-surface-variant leading-snug">
              Caveman-simple English to Past Perfect
            </span>
          </div>
        </button>

        {/* Global Controls: Speed Toggle + Stone Points */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleSpeed}
            aria-label={isSlow ? 'Switch voice speed to normal' : 'Switch voice speed to slow'}
            className="comic-btn inline-flex items-center gap-1.5 min-h-[44px] px-3 sm:px-4 py-1.5 rounded-md bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container whitespace-nowrap shrink-0"
          >
            <Gauge className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            <span className="font-label text-[13px]">
              {isSlow ? 'Voice: Slow' : 'Voice: Normal'}
            </span>
          </button>

          <div
            role="status"
            aria-label={`${points} stone points`}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 sm:px-4 py-1.5 rounded-full bg-gold text-on-gold border-2 border-comic-ink shadow-[2px_2px_0px_#1A1B23] whitespace-nowrap shrink-0"
          >
            <Star className="w-4 h-4 fill-on-gold text-on-gold shrink-0" aria-hidden="true" />
            <span className="font-label text-[15px] tabular-nums">{points} pts</span>
          </div>
        </div>
      </div>

      {/* 10-Level Adventure Strip */}
      <nav aria-label="10 Grammar Levels" className="bg-light-surface-container-low border-t-2 border-comic-ink">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => onSelectView('map')}
            className={`comic-btn shrink-0 inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-md font-label text-[13px] whitespace-nowrap ${
              activeView === 'map'
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
            }`}
          >
            <MapIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            Map
          </button>

          <button
            type="button"
            onClick={() => onSelectView('cheat-sheet')}
            className={`comic-btn shrink-0 inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-md font-label text-[13px] whitespace-nowrap ${
              activeView === 'cheat-sheet'
                ? 'bg-gold text-on-gold'
                : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
            Cheat Sheet
          </button>

          <div className="w-px h-6 bg-light-outline-variant shrink-0 mx-0.5" aria-hidden="true" />

          <div className="flex items-center gap-2">
            {GRAMMAR_RULES.map((rule) => {
              const isSelected =
                (activeView === 'comic' || activeView === 'write') && activeLevel === rule.n;
              const isMastered = masteredLevels.includes(rule.n);

              return (
                <button
                  key={rule.n}
                  type="button"
                  onClick={() => onSelectView('comic', rule.n)}
                  className={`comic-btn shrink-0 inline-flex items-center gap-1 min-h-[40px] px-3 py-1.5 rounded-md font-label text-[13px] whitespace-nowrap ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  {isMastered && (
                    <Check
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isSelected ? 'text-gold' : 'text-success'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{rule.shortNav}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
