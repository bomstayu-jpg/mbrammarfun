import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ListChecks,
  PenTool,
  Square,
  Star,
  Volume2,
  XCircle,
} from 'lucide-react';
import { ASSETS, CHAPTERS, GRAMMAR_RULES } from '../data/grammarData';
import type { AppView, GrammarRule } from '../types/grammar';

interface ComicLessonViewProps {
  rule: GrammarRule;
  masteredLevels: number[];
  answeredQuizIds: string[];
  speakingId: string | null;
  onSpeak: (id: string, text: string) => void;
  onStopSpeaking: () => void;
  onQuizCorrect: (levelNumber: number, quizId: string, allLevelQuestionsAnswered: boolean) => void;
  onNavigate: (view: AppView, level?: number) => void;
}

export function ComicLessonView({
  rule,
  masteredLevels,
  answeredQuizIds,
  speakingId,
  onSpeak,
  onStopSpeaking,
  onQuizCorrect,
  onNavigate,
}: ComicLessonViewProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setSelectedAnswers({});
  }, [rule.n]);

  const chapterMeta = CHAPTERS.find((c) => c.key === rule.chapter) ?? CHAPTERS[0];
  const isMastered = masteredLevels.includes(rule.n);
  const prevLevel = rule.n > 1 ? rule.n - 1 : null;
  const nextLevel = rule.n < GRAMMAR_RULES.length ? rule.n + 1 : null;

  const handleChooseOption = (questionId: string, optionIdx: number, correctIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    if (optionIdx === correctIdx) {
      const updatedAnswered = new Set([...answeredQuizIds, questionId]);
      const allCorrect = rule.quiz.every((q) => updatedAnswered.has(q.id));
      onQuizCorrect(rule.n, questionId, allCorrect);
    }
  };

  return (
    <div className="flex flex-col gap-10">
      {/* Level Banner */}
      <section className="comic-card rounded-lg overflow-hidden bg-light-surface-container-lowest">
        <div className="relative h-40 sm:h-48 w-full border-b-2 border-comic-ink overflow-hidden">
          <img
            src={chapterMeta.image}
            alt={chapterMeta.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1B23]/85 via-[#1A1B23]/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center flex-wrap gap-2">
                <span className="font-label text-[13px] px-2.5 py-0.5 rounded-full bg-gold text-on-gold border border-comic-ink">
                  Level {rule.n} of 10
                </span>
                <span className={`font-label text-[13px] px-2.5 py-0.5 rounded-full border border-comic-ink ${rule.badgeClasses}`}>
                  {rule.chapterLabel} • {rule.chapterName}
                </span>
                {isMastered && (
                  <span className="inline-flex items-center gap-1 font-label text-[13px] px-2.5 py-0.5 rounded-full bg-success text-on-success border border-comic-ink">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Mastered
                  </span>
                )}
              </div>
              <h1 className="font-display text-[34px] sm:text-[42px] leading-none text-white">
                {rule.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate('write', rule.n)}
                className="comic-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-[14px] hover:bg-light-primary-container whitespace-nowrap"
              >
                <PenTool className="w-4 h-4 shrink-0" aria-hidden="true" />
                Write + AI
              </button>
              {rule.hasIrregularVerbs && (
                <button
                  type="button"
                  onClick={() => onNavigate('verbs', rule.n)}
                  className="comic-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-gold text-on-gold font-label text-[14px] whitespace-nowrap"
                >
                  <ListChecks className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Irregular Verbs
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Formula Building Blocks */}
        <div className="p-5 sm:p-6 bg-gold-container flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-body text-[15px] sm:text-[16px] text-on-gold-container">
              {rule.rule}
            </p>
            <button
              type="button"
              onClick={() => {
                const id = `comic-summary-${rule.n}`;
                if (speakingId === id) {
                  onStopSpeaking();
                } else {
                  onSpeak(id, `${rule.title}. ${rule.rule} Example: ${rule.example}`);
                }
              }}
              className="comic-btn inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-1.5 rounded-md bg-light-surface-container-lowest text-light-primary font-label text-[13px] whitespace-nowrap"
            >
              {speakingId === `comic-summary-${rule.n}` ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  Stop
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  Read rule
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {rule.formulaParts.map((part, idx) => (
              <div
                key={part.label}
                className="rounded-md bg-light-surface-container-lowest border-2 border-comic-ink px-4 py-3 flex flex-col gap-0.5 shadow-[2px_2px_0px_#1A1B23]"
              >
                <span className="font-label text-[12px] text-light-on-surface-variant">
                  Block {idx + 1}: {part.label}
                </span>
                <span className="font-mono font-bold text-[15px] text-light-primary">
                  {part.example}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Panel Comic Strip */}
      <section aria-labelledby="comic-strip-heading" className="flex flex-col gap-4">
        <h2 id="comic-strip-heading" className="font-display text-[30px] leading-tight text-light-on-surface">
          Ug&apos;s 3-Panel Comic Explanation
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {rule.comicPanels.map((panel) => {
            const panelSpeakId = `panel-${rule.n}-${panel.step}`;
            const isSpeaking = speakingId === panelSpeakId;
            const panelBg =
              panel.mood === 'curious'
                ? 'bg-light-surface-container-low'
                : panel.mood === 'action'
                ? 'bg-gold-container'
                : 'bg-success-container';

            return (
              <article
                key={panel.step}
                className={`comic-card rounded-lg ${panelBg} p-5 flex flex-col justify-between gap-4`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-[13px] px-2.5 py-0.5 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-comic-ink">
                      Panel {panel.step} • {panel.sceneTag}
                    </span>
                    <button
                      type="button"
                      aria-label={`Listen to panel ${panel.step}`}
                      onClick={() =>
                        isSpeaking
                          ? onStopSpeaking()
                          : onSpeak(panelSpeakId, `${panel.caption} ${panel.dialogue}`)
                      }
                      className={`inline-flex items-center justify-center w-[40px] h-[40px] rounded-full border-2 border-comic-ink shrink-0 ${
                        isSpeaking
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container'
                      }`}
                    >
                      {isSpeaking ? (
                        <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      ) : (
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <p className="font-label text-[13px] text-light-on-surface-variant">
                    {panel.caption}
                  </p>

                  {/* Speech bubble */}
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-full border-2 border-comic-ink overflow-hidden shrink-0 bg-white">
                      <img
                        src={ASSETS.ugAvatar}
                        alt="Ug speaking"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="rounded-lg bg-light-surface-container-lowest border-2 border-comic-ink px-3.5 py-2.5 font-body text-[15px] leading-snug text-light-on-surface shadow-[2px_2px_0px_#1A1B23]">
                      {panel.dialogue}
                    </div>
                  </div>
                </div>

                <div className="rounded-md bg-light-surface-container-lowest border-2 border-comic-ink px-3 py-2">
                  <code className="font-mono font-bold text-[14px] text-light-primary">
                    {panel.highlight}
                  </code>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Common Mistake vs Fix */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="comic-card rounded-lg bg-light-error-container text-light-on-error-container p-5 flex flex-col gap-2">
          <div className="inline-flex items-center gap-2 font-label text-[14px]">
            <XCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
            Watch out (Common Trap)
          </div>
          <p className="font-body text-[17px] line-through decoration-2">
            &ldquo;{rule.wrongExample}&rdquo;
          </p>
          <p className="font-label text-[13px] opacity-90">{rule.tip}</p>
        </div>

        <div className="comic-card rounded-lg bg-success-container text-on-success-container p-5 flex flex-col gap-2">
          <div className="inline-flex items-center gap-2 font-label text-[14px]">
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            Ug&apos;s Right Way
          </div>
          <p className="font-body text-[17px] font-medium">
            &ldquo;{rule.rightExample}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => onSpeak(`right-${rule.n}`, rule.rightExample)}
            className="self-start comic-btn mt-1 inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1 rounded-md bg-light-surface-container-lowest text-success font-label text-[13px]"
          >
            <Volume2 className="w-4 h-4" aria-hidden="true" />
            Hear right example
          </button>
        </div>
      </section>

      {/* Quick 3-Question Check */}
      <section
        aria-labelledby="quick-check-heading"
        className="comic-card rounded-lg bg-light-surface-container-lowest p-5 sm:p-6 flex flex-col gap-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 id="quick-check-heading" className="font-display text-[30px] leading-tight text-light-on-surface">
              Quick Check Quiz
            </h2>
            <p className="font-body text-[14px] text-light-on-surface-variant">
              Earn +10 Stone Points for each new correct answer and master Level {rule.n}!
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 font-label text-[13px] px-3 py-1 rounded-full bg-gold-container text-on-gold-container border border-comic-ink tabular-nums">
            <Star className="w-4 h-4 fill-gold text-comic-ink" aria-hidden="true" />
            {rule.quiz.filter((q) => answeredQuizIds.includes(q.id)).length}/{rule.quiz.length} solved
          </span>
        </div>

        <div className="flex flex-col gap-4">
          {rule.quiz.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            const alreadySolved = answeredQuizIds.includes(q.id);
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-lg bg-light-surface-container-low border-2 border-comic-ink p-4 flex flex-col gap-3"
              >
                <p className="font-body text-[16px] text-light-on-surface">
                  <span className="font-label text-light-primary mr-2">{qIdx + 1}.</span>
                  {q.prompt}
                </p>

                <div className="flex flex-wrap gap-2">
                  {q.options.map((opt, oIdx) => {
                    const isThisChosen = chosen === oIdx;
                    const isThisCorrect = oIdx === q.correctIndex;

                    let btnClass =
                      'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container';
                    if (alreadySolved && isThisCorrect) {
                      btnClass = 'bg-success text-on-success';
                    } else if (isThisChosen && isThisCorrect) {
                      btnClass = 'bg-success text-on-success';
                    } else if (isThisChosen && !isThisCorrect) {
                      btnClass = 'bg-light-error text-light-on-error';
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleChooseOption(q.id, oIdx, q.correctIndex)}
                        className={`comic-btn min-h-[42px] px-4 py-1.5 rounded-md font-label text-[14px] whitespace-nowrap ${btnClass}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {(chosen !== undefined || alreadySolved) && (
                  <p
                    className={`font-label text-[13px] ${
                      isCorrect || alreadySolved ? 'text-success' : 'text-light-error'
                    }`}
                  >
                    {isCorrect || alreadySolved
                      ? `Correct! ${q.explanation}`
                      : `Not quite — try again! Hint: ${q.explanation}`}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Prev / Next Level Nav */}
      <nav className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('cheat-sheet')}
            className="comic-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-light-surface-container-lowest text-light-on-surface font-label text-[14px]"
          >
            Cheat Sheet
          </button>
          {prevLevel && (
            <button
              type="button"
              onClick={() => onNavigate('comic', prevLevel)}
              className="comic-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-light-surface-container-low text-light-on-surface font-label text-[14px]"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              Level {prevLevel}
            </button>
          )}
        </div>

        {nextLevel ? (
          <button
            type="button"
            onClick={() => onNavigate('comic', nextLevel)}
            className="comic-btn-lg inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-[14px] hover:bg-light-primary-container"
          >
            Next: Level {nextLevel}
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="comic-btn-lg inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-md bg-gold text-on-gold font-label text-[14px]"
          >
            Back to Quest Map
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        )}
      </nav>
    </div>
  );
}
