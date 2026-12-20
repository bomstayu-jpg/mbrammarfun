import { useState, useEffect } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Send,
  Star,
  Volume2,
} from 'lucide-react';
import { ASSETS, GRAMMAR_RULES } from '../data/grammarData';
import type {
  AppView,
  GrammarRule,
  SavedWritingAttempt,
  WritingCheckResult,
} from '../types/grammar';

interface WriteCheckViewProps {
  rule: GrammarRule;
  recentAttempts: SavedWritingAttempt[];
  onSelectLevel: (level: number) => void;
  onSpeak: (id: string, text: string) => void;
  onSaveAttempt: (attempt: SavedWritingAttempt, awardPoints: boolean) => void;
  onNavigate: (view: AppView, level?: number) => void;
}

export function WriteCheckView({
  rule,
  recentAttempts,
  onSelectLevel,
  onSpeak,
  onSaveAttempt,
  onNavigate,
}: WriteCheckViewProps) {
  const [sentence, setSentence] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<WritingCheckResult | null>(null);

  useEffect(() => {
    setResult(null);
    setErrorMsg(null);
    setSentence('');
  }, [rule.n]);

  const levelAttempts = recentAttempts.filter((a) => a.levelNumber === rule.n).slice(0, 5);

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = sentence.trim();
    if (trimmed.length < 3) {
      setErrorMsg('Please write a short English sentence first.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setResult(null);

    try {
      const response = await fetch('/api/check-sentence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sentence: trimmed,
          levelNumber: rule.n,
          ruleTitle: rule.title,
          formula: rule.formula,
          ruleDescription: rule.rule,
          promptGoal: rule.writingPrompt,
        }),
      });

      const data = (await response.json()) as {
        result?: WritingCheckResult;
        error?: string;
      };

      if (!response.ok || !data.result) {
        setErrorMsg(
          data.error || 'Could not check your sentence right now. Please try again.'
        );
        return;
      }

      setResult(data.result);

      const attempt: SavedWritingAttempt = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        levelNumber: rule.n,
        sentence: trimmed,
        score: data.result.score,
        isCorrect: data.result.isCorrect,
        headline: data.result.headline,
        correctedSentence: data.result.correctedSentence,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      onSaveAttempt(attempt, data.result.score >= 80);
    } catch {
      setErrorMsg('Network error while contacting the grammar checker. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Top Studio Header */}
      <section className="comic-card rounded-lg bg-gold-container text-on-gold-container p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 max-w-2xl">
          <div className="w-16 h-16 rounded-full border-2 border-comic-ink overflow-hidden shrink-0 bg-white">
            <img
              src={ASSETS.ugAvatar}
              alt="Ug ready to check your writing"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="self-start font-label text-[13px] px-3 py-0.5 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-comic-ink">
              Level {rule.n} • Write + AI Check
            </span>
            <h1 className="font-display text-[34px] sm:text-[40px] leading-tight text-on-gold-container">
              Write &amp; Check: {rule.title}
            </h1>
            <p className="font-body text-[15px] text-on-gold-container">
              Score 80+ to earn +15 Stone Points! Ug checks your grammar and gives friendly tips.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('comic', rule.n)}
            className="comic-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-light-surface-container-lowest text-light-on-surface font-label text-[14px]"
          >
            View Comic
          </button>
          <button
            type="button"
            onClick={() => onNavigate('cheat-sheet')}
            className="comic-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-light-surface-container-lowest text-light-on-surface font-label text-[14px]"
          >
            <ArrowLeft className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            Cheat Sheet
          </button>
        </div>
      </section>

      {/* Level Switcher */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-label text-[13px] text-light-on-surface-variant mr-1">
          Practice level:
        </span>
        {GRAMMAR_RULES.map((r) => (
          <button
            key={r.n}
            type="button"
            onClick={() => onSelectLevel(r.n)}
            className={`comic-btn min-w-[40px] min-h-[40px] px-3 py-1 rounded-full font-label text-[13px] tabular-nums ${
              r.n === rule.n
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
            }`}
          >
            {r.n}
          </button>
        ))}
      </div>

      {/* Main Two-Column Practice Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Writing Form */}
        <form
          onSubmit={handleCheck}
          className="lg:col-span-7 comic-card rounded-lg bg-light-surface-container-lowest p-5 sm:p-6 flex flex-col gap-5"
        >
          <div className="rounded-md bg-light-surface-container-low border-2 border-comic-ink px-4 py-3 flex flex-col gap-1">
            <span className="font-label text-[12px] text-light-on-surface-variant">
              Rule Formula
            </span>
            <code className="font-mono font-bold text-[15px] text-light-primary">
              {rule.formula}
            </code>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="grammar-sentence-input"
              className="font-title text-[18px] text-light-on-surface"
            >
              {rule.writingPrompt}
            </label>
            <textarea
              id="grammar-sentence-input"
              rows={4}
              value={sentence}
              onChange={(e) => setSentence(e.target.value)}
              placeholder={`Example: ${rule.example}`}
              className="w-full rounded-md border-2 border-comic-ink bg-light-surface px-4 py-3 font-body text-[16px] text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-light-primary"
            />
          </div>

          {/* Starter Ideas */}
          <div className="flex flex-col gap-2">
            <span className="font-label text-[13px] text-light-on-surface-variant">
              Need a starter idea? Tap one to try:
            </span>
            <div className="flex flex-wrap gap-2">
              {rule.starterIdeas.map((idea) => (
                <button
                  key={idea}
                  type="button"
                  onClick={() => setSentence(idea)}
                  className="comic-btn text-left px-3 py-1.5 rounded-md bg-light-surface-container-low text-light-on-surface font-body text-[13px] hover:bg-light-surface-container"
                >
                  &ldquo;{idea}&rdquo;
                </button>
              ))}
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-md border-2 border-comic-ink bg-light-error-container text-light-on-error-container p-3.5 flex items-start gap-2.5"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-label text-[14px] leading-snug">{errorMsg}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t-2 border-light-surface-container">
            <span className="font-label text-[12px] text-light-on-surface-variant tabular-nums">
              {sentence.trim().length}/400 characters
            </span>
            <button
              type="submit"
              disabled={isLoading}
              className="comic-btn-lg inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-[15px] hover:bg-light-primary-container disabled:opacity-60 whitespace-nowrap"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                  Checking with AI...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Check my sentence
                </>
              )}
            </button>
          </div>
        </form>

        {/* Right: AI Feedback Card + Recent Attempts */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="comic-card rounded-lg bg-light-surface-container-lowest p-5 sm:p-6 flex flex-col gap-4">
            <h2 className="font-title text-[20px] text-light-on-surface">
              Ug&apos;s Feedback
            </h2>

            {!result && !isLoading && (
              <div className="rounded-md bg-light-surface-container-low border-2 border-dashed border-light-outline p-5 text-center flex flex-col items-center gap-2">
                <p className="font-body text-[15px] text-light-on-surface-variant">
                  Write a sentence using <strong>{rule.title}</strong> and press &ldquo;Check my sentence&rdquo;.
                </p>
                <p className="font-label text-[13px] text-light-tertiary">
                  {rule.tip}
                </p>
              </div>
            )}

            {isLoading && (
              <div className="rounded-md bg-gold-container border-2 border-comic-ink p-5 flex items-center gap-3">
                <Loader2 className="w-6 h-6 animate-spin text-on-gold-container shrink-0" aria-hidden="true" />
                <p className="font-body text-[15px] text-on-gold-container">
                  Ug is reading your stone tablet carefully...
                </p>
              </div>
            )}

            {result && (
              <div className="flex flex-col gap-3">
                <div
                  className={`rounded-md border-2 border-comic-ink p-4 flex items-center justify-between gap-3 ${
                    result.score >= 80
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-gold-container text-on-gold-container'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {result.score >= 80 ? (
                      <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Star className="w-5 h-5 shrink-0" aria-hidden="true" />
                    )}
                    <span className="font-title text-[16px] leading-tight">
                      {result.headline}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-[18px] tabular-nums shrink-0">
                    {result.score}/100
                  </span>
                </div>

                <p className="font-body text-[15px] leading-relaxed text-light-on-surface">
                  {result.feedback}
                </p>

                <div className="rounded-md bg-light-surface-container-low border-2 border-comic-ink p-3.5 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-[12px] text-light-on-surface-variant">
                      Polished version
                    </span>
                    <button
                      type="button"
                      onClick={() => onSpeak('corrected-sentence', result.correctedSentence)}
                      className="inline-flex items-center gap-1 font-label text-[12px] text-light-primary hover:underline"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Listen
                    </button>
                  </div>
                  <p className="font-body text-[15px] font-medium text-light-primary">
                    &ldquo;{result.correctedSentence}&rdquo;
                  </p>
                </div>

                <p className="font-label text-[13px] text-light-tertiary">
                  Tip: {result.tip}
                </p>
              </div>
            )}
          </div>

          {levelAttempts.length > 0 && (
            <div className="comic-card rounded-lg bg-light-surface-container-lowest p-5 flex flex-col gap-3">
              <h3 className="font-title text-[17px] text-light-on-surface">
                Recent Level {rule.n} Checks
              </h3>
              <ul className="flex flex-col gap-2.5">
                {levelAttempts.map((a) => (
                  <li
                    key={a.id}
                    className="rounded-md bg-light-surface-container-low border border-comic-ink px-3 py-2 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="font-body text-[14px] text-light-on-surface truncate">
                        &ldquo;{a.sentence}&rdquo;
                      </p>
                      <span className="font-label text-[12px] text-light-on-surface-variant">
                        {a.timestamp}
                      </span>
                    </div>
                    <span
                      className={`font-mono font-bold text-[13px] px-2 py-0.5 rounded-full border border-comic-ink tabular-nums shrink-0 ${
                        a.score >= 80
                          ? 'bg-success-container text-on-success-container'
                          : 'bg-gold-container text-on-gold-container'
                      }`}
                    >
                      {a.score}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
