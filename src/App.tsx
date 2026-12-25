import { useCallback, useEffect, useState } from 'react';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { ChaptersView } from './components/ChaptersView';
import { HomeView } from './components/HomeView';
import { HowToPlayView } from './components/HowToPlayView';
import { LeaderboardView } from './components/LeaderboardView';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';
import { TopBar } from './components/TopBar';
import { buildQuestionDeck } from './data/questions';
import {
  computeGrade,
  DEFAULT_PROFILE,
  getRankForXp,
  loadLeaderboard,
  loadMuted,
  loadProfile,
  saveLeaderboard,
  saveMuted,
  saveProfile,
} from './data/ranks';
import {
  AnsweredRecord,
  AppView,
  ChapterId,
  GameMode,
  LeaderboardEntry,
  PlayerProfile,
  QuizSessionConfig,
} from './types';
import { soundFx } from './utils/sound';

interface CompletedSessionState {
  mode: GameMode;
  chapterId?: ChapterId;
  records: AnsweredRecord[];
  finalScore: number;
  maxCombo: number;
  xpEarned: number;
  previousXp: number;
  leaderboardRank: number;
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [selectedMode, setSelectedMode] = useState<GameMode>('challenge');
  const [profile, setProfile] = useState<PlayerProfile>(() => loadProfile());
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => loadLeaderboard());
  const [muted, setMuted] = useState<boolean>(() => loadMuted());

  const [activeSession, setActiveSession] = useState<QuizSessionConfig | null>(null);
  const [completedSession, setCompletedSession] = useState<CompletedSessionState | null>(null);

  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [confettiIntensity, setConfettiIntensity] = useState<'small' | 'celebration'>('small');

  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  useEffect(() => {
    saveLeaderboard(leaderboard);
  }, [leaderboard]);

  useEffect(() => {
    saveMuted(muted);
  }, [muted]);

  const handleUpdateProfile = useCallback((name: string, className: string) => {
    setProfile((prev) => ({ ...prev, name, className }));
  }, []);

  const triggerConfetti = useCallback((intensity: 'small' | 'celebration') => {
    setConfettiIntensity(intensity);
    setConfettiTrigger((n) => n + 1);
  }, []);

  const startGame = useCallback(
    (mode: GameMode, chapterId?: ChapterId) => {
      soundFx.click(muted);
      const questions = buildQuestionDeck(mode, chapterId);
      const timePerQuestion = mode === 'marathon' ? 22 : mode === 'chapter' ? 25 : 20;
      setSelectedMode(mode === 'chapter' ? 'challenge' : mode);
      setActiveSession({
        mode,
        chapterId,
        questions,
        timePerQuestion,
      });
      setView('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [muted]
  );

  const handleFinishQuiz = useCallback(
    (records: AnsweredRecord[], finalScore: number, maxCombo: number) => {
      if (!activeSession) return;
      const totalQuestions = records.length;
      const correctCount = records.filter((r) => r.isCorrect).length;
      const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
      const avgTimeSec =
        totalQuestions > 0
          ? Number((records.reduce((acc, r) => acc + r.timeSpentSec, 0) / totalQuestions).toFixed(1))
          : 0;
      const grade = computeGrade(accuracy);

      // XP reward: scaled from score + completion bonus
      const xpEarned = Math.max(
        60,
        Math.round(finalScore * 0.28) + correctCount * 15 + (grade === 'S' ? 120 : grade === 'A' ? 60 : 0)
      );

      const previousXp = profile.totalXp;
      const nextXp = previousXp + xpEarned;
      const nextRank = getRankForXp(nextXp);

      const displayName = profile.name.trim() || 'Siswa Nusantara';
      const displayClass = profile.className.trim() || 'XI Merdeka';

      const newEntry: LeaderboardEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        playerName: displayName,
        className: displayClass,
        mode: activeSession.mode,
        chapterId: activeSession.chapterId,
        score: finalScore,
        correctCount,
        totalQuestions,
        accuracy,
        maxCombo,
        avgTimeSec,
        grade,
        rankTitle: nextRank.title,
        dateIso: new Date().toISOString(),
      };

      const nextBoard = [...leaderboard, newEntry].sort(
        (a, b) => b.score - a.score || b.accuracy - a.accuracy
      );
      const leaderboardRank = nextBoard.findIndex((e) => e.id === newEntry.id) + 1;

      setLeaderboard(nextBoard);
      setProfile((prev) => ({
        ...prev,
        totalXp: nextXp,
        gamesPlayed: prev.gamesPlayed + 1,
        bestScore: Math.max(prev.bestScore, finalScore),
        chapterBest: activeSession.chapterId
          ? {
              ...prev.chapterBest,
              [activeSession.chapterId]: Math.max(
                prev.chapterBest[activeSession.chapterId] ?? 0,
                finalScore
              ),
            }
          : prev.chapterBest,
      }));

      setCompletedSession({
        mode: activeSession.mode,
        chapterId: activeSession.chapterId,
        records,
        finalScore,
        maxCombo,
        xpEarned,
        previousXp,
        leaderboardRank,
      });

      const highGrade = grade === 'S' || grade === 'A' || grade === 'B';
      soundFx.finish(muted, highGrade);
      if (highGrade) {
        triggerConfetti('celebration');
      }

      setView('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeSession, leaderboard, muted, profile, triggerConfetti]
  );

  const handleResetRecords = useCallback(() => {
    setLeaderboard([]);
    setProfile((prev) => ({
      ...DEFAULT_PROFILE,
      name: prev.name,
      className: prev.className,
    }));
  }, []);

  const handleNavigate = useCallback(
    (next: AppView) => {
      soundFx.click(muted);
      setView(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [muted]
  );

  return (
    <div className="min-h-screen flex flex-col text-[#1A2229]">
      <ConfettiCanvas trigger={confettiTrigger} intensity={confettiIntensity} />

      <TopBar
        currentView={view}
        onNavigate={handleNavigate}
        onStartQuickQuiz={() => startGame(selectedMode === 'chapter' ? 'challenge' : selectedMode)}
      />

      <main className="flex-1">
        {view === 'home' && (
          <HomeView
            profile={profile}
            leaderboard={leaderboard}
            selectedMode={selectedMode}
            onSelectMode={setSelectedMode}
            onUpdateProfile={handleUpdateProfile}
            onStartGame={startGame}
            onNavigate={handleNavigate}
          />
        )}

        {view === 'chapters' && (
          <ChaptersView profile={profile} onStartGame={startGame} />
        )}

        {view === 'quiz' && activeSession && (
          <QuizView
            session={activeSession}
            playerName={profile.name.trim() || 'Siswa Nusantara'}
            muted={muted}
            onToggleMute={() => setMuted((m) => !m)}
            onStreakMilestone={() => triggerConfetti('small')}
            onFinish={handleFinishQuiz}
            onAbort={() => handleNavigate('home')}
          />
        )}

        {view === 'result' && completedSession && (
          <ResultView
            mode={completedSession.mode}
            chapterId={completedSession.chapterId}
            records={completedSession.records}
            finalScore={completedSession.finalScore}
            maxCombo={completedSession.maxCombo}
            xpEarned={completedSession.xpEarned}
            previousXp={completedSession.previousXp}
            leaderboardRank={completedSession.leaderboardRank}
            profile={profile}
            onPlayAgain={() => startGame(completedSession.mode, completedSession.chapterId)}
            onViewLeaderboard={() => handleNavigate('leaderboard')}
            onGoHome={() => handleNavigate('home')}
          />
        )}

        {view === 'leaderboard' && (
          <LeaderboardView
            profile={profile}
            entries={leaderboard}
            onStartQuiz={(mode) => startGame(mode)}
            onResetRecords={handleResetRecords}
          />
        )}

        {view === 'howto' && (
          <HowToPlayView onStartQuiz={(mode) => startGame(mode)} />
        )}
      </main>

      <footer className="bg-[#FFFFFF]/80 border-t border-[#E2DFD7]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5B646C]">
          <p className="text-[#13314A]">
            <strong className="font-bold tracking-[0.02em]">NUSA KUIS XI</strong> · Kuis Sejarah Indonesia SMA Kelas XI Semester Genap
          </p>
          <p>Seluruh skor dan peringkat tersimpan otomatis di peramban perangkat Anda.</p>
        </div>
      </footer>
    </div>
  );
}
