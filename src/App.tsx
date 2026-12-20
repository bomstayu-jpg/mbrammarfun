import { useState, useEffect, useCallback } from 'react';
import { AppHeader } from './components/AppHeader';
import { CheatSheetView } from './components/CheatSheetView';
import { ComicLessonView } from './components/ComicLessonView';
import { IrregularVerbsView } from './components/IrregularVerbsView';
import { QuestMapView } from './components/QuestMapView';
import { WriteCheckView } from './components/WriteCheckView';
import { GRAMMAR_RULES, IRREGULAR_VERBS } from './data/grammarData';
import type { AppView, SavedWritingAttempt, UserProgress } from './types/grammar';
import { speakText, stopSpeaking } from './utils/speech';
import { loadProgress, saveProgress } from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeView, setActiveView] = useState<AppView>('cheat-sheet');
  const [activeLevel, setActiveLevel] = useState<number>(1);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const currentRule =
    GRAMMAR_RULES.find((r) => r.n === activeLevel) ?? GRAMMAR_RULES[0];

  const handleToggleSpeed = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      speechRate: prev.speechRate === 1.0 ? 0.72 : 1.0,
    }));
  }, []);

  const handleSpeak = useCallback(
    (id: string, text: string) => {
      setSpeakingId(id);
      speakText(text, progress.speechRate, () => {
        setSpeakingId((curr) => (curr === id ? null : curr));
      });
    },
    [progress.speechRate]
  );

  const handleStopSpeaking = useCallback(() => {
    stopSpeaking();
    setSpeakingId(null);
  }, []);

  const handleNavigate = useCallback((view: AppView, level?: number) => {
    stopSpeaking();
    setSpeakingId(null);
    if (typeof level === 'number' && level >= 1 && level <= GRAMMAR_RULES.length) {
      setActiveLevel(level);
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleQuizCorrect = useCallback(
    (levelNumber: number, quizId: string, allLevelQuestionsAnswered: boolean) => {
      setProgress((prev) => {
        const isNewQuestion = !prev.answeredQuizIds.includes(quizId);
        const isNewMastery =
          allLevelQuestionsAnswered && !prev.masteredLevels.includes(levelNumber);

        if (!isNewQuestion && !isNewMastery) return prev;

        return {
          ...prev,
          points: prev.points + (isNewQuestion ? 10 : 0) + (isNewMastery ? 20 : 0),
          answeredQuizIds: isNewQuestion
            ? [...prev.answeredQuizIds, quizId]
            : prev.answeredQuizIds,
          masteredLevels: isNewMastery
            ? [...prev.masteredLevels, levelNumber]
            : prev.masteredLevels,
        };
      });
    },
    []
  );

  const handleSaveWritingAttempt = useCallback(
    (attempt: SavedWritingAttempt, awardPoints: boolean) => {
      setProgress((prev) => ({
        ...prev,
        points: prev.points + (awardPoints ? 15 : 0),
        writingAttempts: [attempt, ...prev.writingAttempts].slice(0, 20),
      }));
    },
    []
  );

  const handleVerbMastered = useCallback((v1: string) => {
    setProgress((prev) => {
      if (prev.masteredVerbs.includes(v1)) return prev;
      return {
        ...prev,
        points: prev.points + 10,
        masteredVerbs: [...prev.masteredVerbs, v1],
      };
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <AppHeader
        activeView={activeView}
        activeLevel={activeLevel}
        points={progress.points}
        masteredLevels={progress.masteredLevels}
        speechRate={progress.speechRate}
        onToggleSpeed={handleToggleSpeed}
        onSelectView={handleNavigate}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeView === 'cheat-sheet' && (
          <CheatSheetView
            masteredLevels={progress.masteredLevels}
            speakingId={speakingId}
            onSpeak={handleSpeak}
            onStopSpeaking={handleStopSpeaking}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'map' && (
          <QuestMapView
            points={progress.points}
            masteredLevels={progress.masteredLevels}
            masteredVerbsCount={progress.masteredVerbs.length}
            totalVerbsCount={IRREGULAR_VERBS.length}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'comic' && (
          <ComicLessonView
            rule={currentRule}
            masteredLevels={progress.masteredLevels}
            answeredQuizIds={progress.answeredQuizIds}
            speakingId={speakingId}
            onSpeak={handleSpeak}
            onStopSpeaking={handleStopSpeaking}
            onQuizCorrect={handleQuizCorrect}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'write' && (
          <WriteCheckView
            rule={currentRule}
            recentAttempts={progress.writingAttempts}
            onSelectLevel={setActiveLevel}
            onSpeak={handleSpeak}
            onSaveAttempt={handleSaveWritingAttempt}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'verbs' && (
          <IrregularVerbsView
            returnLevel={activeLevel}
            masteredVerbs={progress.masteredVerbs}
            onVerbMastered={handleVerbMastered}
            onSpeak={handleSpeak}
            onNavigate={handleNavigate}
          />
        )}
      </main>
    </div>
  );
}
