import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  RefreshCw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { ASSETS, IRREGULAR_VERBS } from '../data/grammarData';
import type { AppView } from '../types/grammar';

interface IrregularVerbsViewProps {
  returnLevel: number;
  masteredVerbs: string[];
  onVerbMastered: (v1: string) => void;
  onSpeak: (id: string, text: string) => void;
  onNavigate: (view: AppView, level?: number) => void;
}

export function IrregularVerbsView({
  returnLevel,
  masteredVerbs,
  onVerbMastered,
  onSpeak,
  onNavigate,
}: IrregularVerbsViewProps) {
  const [mode, setMode] = useState<'table' | 'practice'>('table');
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [v2Input, setV2Input] = useState('');
  const [v3Input, setV3Input] = useState('');
  const [checkState, setCheckState] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const currentVerb = IRREGULAR_VERBS[practiceIdx % IRREGULAR_VERBS.length];

  const handleCheckPractice = (e: React.FormEvent) => {
    e.preventDefault();
    const okV2 = v2Input.trim().toLowerCase() === currentVerb.v2.toLowerCase();
    const okV3 = v3Input.trim().toLowerCase() === currentVerb.v3.toLowerCase();

    if (okV2 && okV3) {
      setCheckState('correct');
      onVerbMastered(currentVerb.v1);
    } else {
      setCheckState('wrong');
    }
  };

  const handleNextVerb = () => {
    setPracticeIdx((idx) => (idx + 1) % IRREGULAR_VERBS.length);
    setV2Input('');
    setV3Input('');
    setCheckState('idle');
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Header Banner */}
      <section className="comic-card rounded-lg bg-gold-container text-on-gold-container p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 max-w-2xl">
          <div className="w-16 h-16 rounded-full border-2 border-comic-ink overflow-hidden shrink-0 bg-white">
            <img
              src={ASSETS.ugAvatar}
              alt="Ug with irregular verbs stone tablet"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="self-start font-label text-[13px] px-3 py-0.5 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-comic-ink">
              For Levels 3, 8, 9 &amp; 10 • {masteredVerbs.length}/{IRREGULAR_VERBS.length} mastered
            </span>
            <h1 className="font-display text-[34px] sm:text-[42px] leading-tight text-on-gold-container">
              Irregular Verbs Stone Tablet
            </h1>
            <p className="font-body text-[15px] text-on-gold-container">
              Tap any speaker to hear V1, V2, and V3 — or switch to Practice Quiz for +10 pts per verb!
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('cheat-sheet', returnLevel)}
          className="comic-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-light-surface-container-lowest text-light-on-surface font-label text-[14px]"
        >
          <ArrowLeft className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
          Back to Cheat Sheet
        </button>
      </section>

      {/* Mode Switch */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setMode('table')}
          className={`comic-btn min-h-[44px] px-4 py-1.5 rounded-full font-label text-[14px] ${
            mode === 'table'
              ? 'bg-light-primary text-light-on-primary'
              : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
          }`}
        >
          Reference Table ({IRREGULAR_VERBS.length} verbs)
        </button>
        <button
          type="button"
          onClick={() => setMode('practice')}
          className={`comic-btn min-h-[44px] px-4 py-1.5 rounded-full font-label text-[14px] ${
            mode === 'practice'
              ? 'bg-light-primary text-light-on-primary'
              : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
          }`}
        >
          Practice Quiz (+10 pts)
        </button>
      </div>

      {mode === 'table' ? (
        <section className="comic-card rounded-lg bg-light-surface-container-lowest overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-surface-container-low border-b-2 border-comic-ink font-label text-[13px] text-light-on-surface">
                  <th className="py-3.5 px-4">V1 (Base)</th>
                  <th className="py-3.5 px-4">V2 (Past Simple)</th>
                  <th className="py-3.5 px-4">V3 (Participle)</th>
                  <th className="py-3.5 px-4 hidden md:table-cell">Example</th>
                  <th className="py-3.5 px-4 text-right">Listen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-surface-container">
                {IRREGULAR_VERBS.map((verb) => {
                  const isDone = masteredVerbs.includes(verb.v1);
                  return (
                    <tr
                      key={verb.v1}
                      className="hover:bg-light-surface-container-low/60 transition-colors"
                    >
                      <td className="py-3 px-4 font-mono font-bold text-[15px] text-light-on-surface">
                        <span className="inline-flex items-center gap-1.5">
                          {isDone && (
                            <CheckCircle2
                              className="w-4 h-4 text-success shrink-0"
                              aria-label="Mastered"
                            />
                          )}
                          {verb.v1}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-[15px] text-light-primary">
                        {verb.v2}
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-[15px] text-light-tertiary">
                        {verb.v3}
                      </td>
                      <td className="py-3 px-4 font-body text-[14px] text-light-on-surface-variant hidden md:table-cell">
                        {verb.example}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          aria-label={`Hear ${verb.v1}, ${verb.v2}, ${verb.v3}`}
                          onClick={() =>
                            onSpeak(
                              `verb-${verb.v1}`,
                              `${verb.v1}, ${verb.v2}, ${verb.v3}. ${verb.example}`
                            )
                          }
                          className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-full bg-light-surface-container-low text-light-primary border-2 border-comic-ink hover:bg-light-surface-container"
                        >
                          <Volume2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <section className="comic-card rounded-lg bg-light-surface-container-lowest p-6 max-w-2xl flex flex-col gap-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-[13px] px-3 py-0.5 rounded-full bg-gold-container text-on-gold-container border border-comic-ink tabular-nums">
              Verb {(practiceIdx % IRREGULAR_VERBS.length) + 1} of {IRREGULAR_VERBS.length}
            </span>
            <button
              type="button"
              onClick={handleNextVerb}
              className="comic-btn inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1 rounded-md bg-light-surface-container-low text-light-on-surface font-label text-[13px]"
            >
              <RefreshCw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Next verb
            </button>
          </div>

          <div>
            <p className="font-label text-[13px] text-light-on-surface-variant">
              Type V2 (Past Simple) and V3 (Past Participle) for:
            </p>
            <h2 className="font-display text-[48px] leading-none text-light-primary mt-1">
              {currentVerb.v1}
            </h2>
            <p className="font-body text-[14px] text-light-on-surface-variant mt-1">
              Meaning: {currentVerb.meaning}
            </p>
          </div>

          <form onSubmit={handleCheckPractice} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="v2-input" className="font-label text-[14px] text-light-on-surface">
                  V2 (Past Simple)
                </label>
                <input
                  id="v2-input"
                  type="text"
                  autoComplete="off"
                  value={v2Input}
                  onChange={(e) => {
                    setV2Input(e.target.value);
                    setCheckState('idle');
                  }}
                  placeholder="e.g. went"
                  className="rounded-md border-2 border-comic-ink bg-light-surface px-4 py-2.5 font-mono font-bold text-[16px] text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="v3-input" className="font-label text-[14px] text-light-on-surface">
                  V3 (Past Participle)
                </label>
                <input
                  id="v3-input"
                  type="text"
                  autoComplete="off"
                  value={v3Input}
                  onChange={(e) => {
                    setV3Input(e.target.value);
                    setCheckState('idle');
                  }}
                  placeholder="e.g. gone"
                  className="rounded-md border-2 border-comic-ink bg-light-surface px-4 py-2.5 font-mono font-bold text-[16px] text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </div>
            </div>

            {checkState === 'correct' && (
              <div className="rounded-md border-2 border-comic-ink bg-success-container text-on-success-container p-4 flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-title text-[16px]">
                    Nailed it! {currentVerb.v1} — {currentVerb.v2} — {currentVerb.v3}
                  </p>
                  <p className="font-body text-[14px] mt-0.5">{currentVerb.example}</p>
                </div>
              </div>
            )}

            {checkState === 'wrong' && (
              <div className="rounded-md border-2 border-comic-ink bg-light-error-container text-light-on-error-container p-4 flex items-start gap-2.5">
                <XCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-title text-[15px]">
                    Keep trying! Answer: {currentVerb.v1} → {currentVerb.v2} → {currentVerb.v3}
                  </p>
                  <p className="font-body text-[14px] mt-0.5">{currentVerb.example}</p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="comic-btn-lg min-h-[44px] px-6 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-[15px]"
              >
                Check answer
              </button>
              <button
                type="button"
                onClick={() =>
                  onSpeak(
                    `practice-${currentVerb.v1}`,
                    `${currentVerb.v1}, ${currentVerb.v2}, ${currentVerb.v3}`
                  )
                }
                className="comic-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-light-surface-container-low text-light-primary font-label text-[14px]"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                Hear pronunciation
              </button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
