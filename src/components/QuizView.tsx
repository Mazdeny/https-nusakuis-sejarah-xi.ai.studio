import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  Lightbulb,
  Plus,
  Scissors,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { CHAPTER_MAP } from '../data/questions';
import { calculateQuestionPoints, getModeLabel } from '../data/ranks';
import {
  AnsweredRecord,
  LifelineState,
  QuizSessionConfig,
  ScorePopup,
} from '../types';
import { soundFx } from '../utils/sound';

interface QuizViewProps {
  session: QuizSessionConfig;
  playerName: string;
  muted: boolean;
  onToggleMute: () => void;
  onStreakMilestone: () => void;
  onFinish: (records: AnsweredRecord[], finalScore: number, maxCombo: number) => void;
  onAbort: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function QuizView({
  session,
  playerName,
  muted,
  onToggleMute,
  onStreakMilestone,
  onFinish,
  onAbort,
}: QuizViewProps) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [displayScore, setDisplayScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [records, setRecords] = useState<AnsweredRecord[]>([]);

  const [timeLeft, setTimeLeft] = useState(session.timePerQuestion);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isTimeout, setIsTimeout] = useState(false);
  const [isLocked, setIsLocked] = useState(false);

  const [lifelines, setLifelines] = useState<LifelineState>({
    fiftyFiftyLeft: session.mode === 'marathon' ? 2 : 1,
    hintLeft: session.mode === 'marathon' ? 2 : 1,
    extraTimeLeft: session.mode === 'marathon' ? 2 : 1,
  });
  const [hiddenOptions, setHiddenOptions] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [usedFiftyThisQ, setUsedFiftyThisQ] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const [popups, setPopups] = useState<ScorePopup[]>([]);
  const popupCounter = useRef(0);
  const questionStartTimeRef = useRef(Date.now());
  const lastTickSecRef = useRef<number | null>(null);

  const currentQuestion = session.questions[index];
  const chapter = CHAPTER_MAP[currentQuestion.chapterId];
  const totalQuestions = session.questions.length;

  const pushPopup = useCallback((label: string, tone: ScorePopup['tone'], sublabel?: string) => {
    popupCounter.current += 1;
    const id = popupCounter.current;
    setPopups((prev) => [...prev, { id, label, sublabel, tone }]);
    window.setTimeout(() => {
      setPopups((prev) => prev.filter((p) => p.id !== id));
    }, 1300);
  }, []);

  // Smooth rolling score number animation
  useEffect(() => {
    if (displayScore === score) return;
    const diff = score - displayScore;
    const step = Math.max(5, Math.ceil(Math.abs(diff) / 8));
    const timer = window.setTimeout(() => {
      setDisplayScore((prev) => {
        if (diff > 0) return Math.min(score, prev + step);
        return Math.max(score, prev - step);
      });
    }, 24);
    return () => window.clearTimeout(timer);
  }, [displayScore, score]);

  const commitAnswer = useCallback(
    (choice: number | null, timedOut: boolean) => {
      if (isLocked) return;
      setIsLocked(true);
      setSelectedIndex(choice);
      setIsTimeout(timedOut);

      const elapsed = Math.min(
        session.timePerQuestion,
        Math.max(1, Math.round((Date.now() - questionStartTimeRef.current) / 1000))
      );
      const isCorrect = !timedOut && choice === currentQuestion.correctIndex;

      let pointsEarned = 0;
      let nextCombo = 0;

      if (isCorrect) {
        nextCombo = combo + 1;
        const breakdown = calculateQuestionPoints({
          difficulty: currentQuestion.difficulty,
          timeRemaining: timeLeft,
          timeLimit: session.timePerQuestion,
          comboCount: nextCombo,
          usedHint: showHint,
        });
        pointsEarned = breakdown.total;
        setScore((prev) => prev + pointsEarned);
        setCombo(nextCombo);
        setMaxCombo((prev) => Math.max(prev, nextCombo));
        soundFx.correct(muted, nextCombo);

        if (nextCombo >= 3) {
          pushPopup(
            `+${pointsEarned}`,
            'combo',
            `Kombo ×${nextCombo} · +${breakdown.speedBonus} cepat`
          );
          if (nextCombo % 3 === 0) {
            onStreakMilestone();
          }
        } else {
          pushPopup(
            `+${pointsEarned}`,
            'positive',
            breakdown.speedBonus > 0 ? `+${breakdown.speedBonus} bonus waktu` : undefined
          );
        }
      } else {
        setCombo(0);
        soundFx.wrong(muted);
        pushPopup(timedOut ? 'Waktu Habis' : 'Kurang Tepat', 'negative');
      }

      const record: AnsweredRecord = {
        question: currentQuestion,
        selectedIndex: choice,
        isCorrect,
        isTimeout: timedOut,
        timeSpentSec: elapsed,
        pointsEarned,
        comboAfter: nextCombo,
        usedHint: showHint,
        usedFiftyFifty: usedFiftyThisQ,
      };
      setRecords((prev) => [...prev, record]);
    },
    [
      isLocked,
      session.timePerQuestion,
      currentQuestion,
      combo,
      timeLeft,
      showHint,
      muted,
      pushPopup,
      onStreakMilestone,
      usedFiftyThisQ,
    ]
  );

  // Countdown timer
  useEffect(() => {
    if (isLocked || confirmExit) return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        const next = prev - 1;
        if (next <= 5 && next > 0 && lastTickSecRef.current !== next) {
          lastTickSecRef.current = next;
          soundFx.tick(muted);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [index, isLocked, confirmExit, muted]);

  // Trigger timeout when timer hits 0
  useEffect(() => {
    if (timeLeft === 0 && !isLocked) {
      commitAnswer(null, true);
    }
  }, [timeLeft, isLocked, commitAnswer]);

  const handleNext = useCallback(() => {
    if (!isLocked) return;
    soundFx.click(muted);
    if (index + 1 >= totalQuestions) {
      onFinish(records, score, maxCombo);
      return;
    }
    setIndex((prev) => prev + 1);
    setTimeLeft(session.timePerQuestion);
    setSelectedIndex(null);
    setIsTimeout(false);
    setIsLocked(false);
    setHiddenOptions([]);
    setShowHint(false);
    setUsedFiftyThisQ(false);
    lastTickSecRef.current = null;
    questionStartTimeRef.current = Date.now();
  }, [isLocked, index, totalQuestions, records, score, maxCombo, onFinish, session.timePerQuestion, muted]);

  const useFiftyFifty = () => {
    if (isLocked || lifelines.fiftyFiftyLeft <= 0 || usedFiftyThisQ) return;
    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== currentQuestion.correctIndex);
    // Shuffle and remove 2 wrong options
    for (let i = wrongIndices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [wrongIndices[i], wrongIndices[j]] = [wrongIndices[j], wrongIndices[i]];
    }
    setHiddenOptions(wrongIndices.slice(0, 2));
    setUsedFiftyThisQ(true);
    setLifelines((prev) => ({ ...prev, fiftyFiftyLeft: prev.fiftyFiftyLeft - 1 }));
    soundFx.lifeline(muted);
    pushPopup('50:50 Aktif', 'time', '2 opsi salah disembunyikan');
  };

  const useHint = useCallback(() => {
    if (isLocked || lifelines.hintLeft <= 0 || showHint) return;
    setShowHint(true);
    setLifelines((prev) => ({ ...prev, hintLeft: prev.hintLeft - 1 }));
    soundFx.lifeline(muted);
  }, [isLocked, lifelines.hintLeft, showHint, muted]);

  const useExtraTime = () => {
    if (isLocked || lifelines.extraTimeLeft <= 0) return;
    setTimeLeft((prev) => Math.min(session.timePerQuestion + 10, prev + 10));
    setLifelines((prev) => ({ ...prev, extraTimeLeft: prev.extraTimeLeft - 1 }));
    soundFx.lifeline(muted);
    pushPopup('+10 Detik', 'time');
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (confirmExit) return;
      const key = e.key.toLowerCase();
      if (!isLocked) {
        const keyMap: Record<string, number> = {
          '1': 0,
          a: 0,
          '2': 1,
          b: 1,
          '3': 2,
          c: 2,
          '4': 3,
          d: 3,
        };
        if (key in keyMap) {
          const idx = keyMap[key];
          if (!hiddenOptions.includes(idx)) {
            e.preventDefault();
            commitAnswer(idx, false);
          }
        } else if (key === 'h') {
          e.preventDefault();
          useHint();
        }
      } else if (key === 'enter' || key === ' ') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmExit, isLocked, hiddenOptions, commitAnswer, handleNext, useHint]);

  // Timer SVG ring geometry
  const ringRadius = 22;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const timerRatio = Math.max(0, Math.min(1, timeLeft / Math.max(session.timePerQuestion, timeLeft)));
  const strokeOffset = ringCircumference * (1 - timerRatio);
  const isUrgent = timeLeft <= 5 && !isLocked;

  const accuracySoFar = useMemo(() => {
    if (records.length === 0) return 0;
    const correct = records.filter((r) => r.isCorrect).length;
    return Math.round((correct / records.length) * 100);
  }, [records]);

  const answeredCorrectly = isLocked && selectedIndex === currentQuestion.correctIndex && !isTimeout;

  return (
    <section className="max-w-[960px] mx-auto px-5 sm:px-8 py-6 sm:py-9 animate-view-fade">
      {/* Unobtrusive Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E2DFD7]">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setConfirmExit(true)}
            aria-label="Keluar dari kuis"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#FFFFFF] border border-[#E2DFD7] text-[#1A2229] hover:border-[#13314A] transition-colors shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <p className="text-xs text-[#5B646C] truncate">
              {getModeLabel(session.mode, session.chapterId)} · {playerName || 'Pemain'}
            </p>
            <p className="font-mono-tabular text-sm font-semibold text-[#13314A]">
              Soal {index + 1} / {totalQuestions}
            </p>
          </div>
        </div>

        {/* Score, Combo, Timer & Audio */}
        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          {/* Combo indicator (only when active) */}
          <div
            className={`hidden sm:flex items-center gap-1.5 text-sm font-semibold transition-all ${
              combo >= 2 ? 'text-[#B58122] opacity-100 scale-100' : 'text-[#868E96] opacity-55 scale-95'
            }`}
            aria-label={`Kombo beruntun ${combo}`}
          >
            <Flame className={`w-4 h-4 ${combo >= 3 ? 'fill-[#B58122]' : ''}`} />
            <span className="font-mono-tabular">Kombo ×{combo}</span>
          </div>

          {/* Score with floating popups */}
          <div className="relative text-right">
            <p className="text-[11px] text-[#5B646C] leading-none mb-1">Skor</p>
            <p className="font-mono-tabular text-xl font-semibold text-[#13314A] leading-none">
              {displayScore.toLocaleString('id-ID')}
            </p>

            {/* Floating Score Burst Popups */}
            <div className="pointer-events-none absolute left-1/2 -top-2 w-44 z-30">
              {popups.map((popup) => (
                <div
                  key={popup.id}
                  className="animate-score-float absolute left-1/2 top-0 text-center whitespace-nowrap"
                >
                  <span
                    className={`block font-mono-tabular text-base font-bold drop-shadow-sm ${
                      popup.tone === 'combo'
                        ? 'text-[#9C6D14]'
                        : popup.tone === 'positive'
                        ? 'text-[#157347]'
                        : popup.tone === 'time'
                        ? 'text-[#13314A]'
                        : 'text-[#B4232C]'
                    }`}
                  >
                    {popup.label}
                  </span>
                  {popup.sublabel && (
                    <span className="block text-[11px] font-medium text-[#5B646C]">
                      {popup.sublabel}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Radial Countdown Timer Ring */}
          <div
            className={`relative w-[52px] h-[52px] flex items-center justify-center shrink-0 ${
              isUrgent ? 'animate-urgent-pulse' : ''
            }`}
            aria-label={`Sisa waktu ${timeLeft} detik`}
          >
            <svg width="52" height="52" viewBox="0 0 52 52" className="-rotate-90">
              <circle
                cx="26"
                cy="26"
                r={ringRadius}
                stroke="#EFECE5"
                strokeWidth="4"
                fill="none"
              />
              <circle
                cx="26"
                cy="26"
                r={ringRadius}
                stroke={isUrgent ? '#B4232C' : timeLeft <= 10 ? '#B58122' : '#13314A'}
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={strokeOffset}
                className="transition-[stroke-dashoffset,stroke] duration-500 ease-linear"
              />
            </svg>
            <span
              className={`absolute font-mono-tabular text-sm font-semibold ${
                isUrgent ? 'text-[#B4232C]' : 'text-[#1A2229]'
              }`}
            >
              {timeLeft}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Nyalakan efek suara' : 'Bisukan efek suara'}
            title={muted ? 'Suara nonaktif' : 'Suara aktif'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#FFFFFF] border border-[#E2DFD7] text-[#5B646C] hover:text-[#13314A] hover:border-[#13314A] transition-colors shrink-0 cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Inline Exit Confirmation */}
      {confirmExit && (
        <div className="mb-6 bg-[#FFFFFF] border border-[#B4232C]/40 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 animate-view-fade">
          <p className="text-sm text-[#1A2229]">
            Keluar sekarang? Progres skor pada sesi ini tidak akan disimpan ke papan peringkat.
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmExit(false)}
              className="px-4 py-2 text-xs font-semibold text-[#1A2229] bg-[#EFECE5] hover:bg-[#E2DFD7] rounded-lg transition-colors cursor-pointer"
            >
              Lanjut Main
            </button>
            <button
              type="button"
              onClick={onAbort}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#B4232C] hover:bg-[#931C23] rounded-lg transition-colors cursor-pointer"
            >
              Keluar
            </button>
          </div>
        </div>
      )}

      {/* Main Question Archival Plate */}
      <div
        key={currentQuestion.id}
        className={`animate-plate-enter bg-[#FFFFFF] border border-[#E2DFD7] rounded-2xl p-6 sm:p-8 ${
          isLocked && !answeredCorrectly ? 'animate-gentle-shake' : ''
        } ${answeredCorrectly ? 'animate-correct-pop' : ''}`}
      >
        {/* Unboxed Quiet Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 text-xs text-[#5B646C]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-[#13314A]">{chapter.shortTitle}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">Tahun {currentQuestion.yearLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{currentQuestion.difficulty}</span>
          </div>

          {/* Mobile combo display */}
          <div className="sm:hidden flex items-center gap-1 font-mono-tabular font-semibold text-[#B58122]">
            {combo >= 2 && (
              <>
                <Flame className="w-3.5 h-3.5 fill-[#B58122]" />
                Kombo ×{combo}
              </>
            )}
          </div>
        </div>

        {/* Question Display */}
        <h2
          className="font-display text-[22px] sm:text-[26px] font-semibold text-[#1A2229] leading-[1.32] mb-6"
          style={{ textWrap: 'balance' }}
        >
          {currentQuestion.question}
        </h2>

        {/* Optional Historical Hint Callout */}
        {showHint && (
          <div className="mb-6 bg-[#FAF2E1] border border-[#E9D7B0] rounded-xl px-4 py-3 flex items-start gap-2.5 animate-view-fade">
            <Lightbulb className="w-4 h-4 text-[#8E5F0F] mt-0.5 shrink-0" />
            <p className="text-sm text-[#5C410C] leading-relaxed">
              <strong className="font-semibold">Petunjuk:</strong> {currentQuestion.hint}
            </p>
          </div>
        )}

        {/* Answer Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {currentQuestion.options.map((option, optIdx) => {
            const isHidden = hiddenOptions.includes(optIdx);
            const isSelected = selectedIndex === optIdx;
            const isCorrectOpt = optIdx === currentQuestion.correctIndex;

            let surfaceClass =
              'bg-[#F6F5F1] border-[#E2DFD7] text-[#1A2229] hover:border-[#13314A] hover:bg-[#FFFFFF]';
            let letterClass = 'bg-[#FFFFFF] text-[#13314A] border-[#E2DFD7]';

            if (isHidden && !isLocked) {
              surfaceClass = 'bg-[#F6F5F1] border-[#EFECE5] text-[#B3B8BC] opacity-45 cursor-not-allowed';
              letterClass = 'bg-[#EFECE5] text-[#B3B8BC] border-[#EFECE5]';
            } else if (isLocked) {
              if (isCorrectOpt) {
                surfaceClass = 'bg-[#E8F5EE] border-[#157347] text-[#0F4F31]';
                letterClass = 'bg-[#157347] text-white border-[#157347]';
              } else if (isSelected && !isCorrectOpt) {
                surfaceClass = 'bg-[#FBEAEC] border-[#B4232C] text-[#7D161D]';
                letterClass = 'bg-[#B4232C] text-white border-[#B4232C]';
              } else {
                surfaceClass = 'bg-[#F6F5F1] border-[#EFECE5] text-[#868E96] opacity-75';
                letterClass = 'bg-[#EFECE5] text-[#868E96] border-[#EFECE5]';
              }
            }

            return (
              <button
                key={optIdx}
                type="button"
                disabled={isLocked || isHidden}
                onClick={() => commitAnswer(optIdx, false)}
                className={`group flex items-start gap-3.5 p-4 rounded-xl border text-left transition-all duration-150 min-h-[60px] ${surfaceClass} ${
                  !isLocked && !isHidden ? 'cursor-pointer active:scale-[0.985]' : ''
                } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13314A]`}
              >
                <span
                  className={`font-mono-tabular text-xs font-semibold w-7 h-7 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${letterClass}`}
                >
                  {OPTION_LETTERS[optIdx]}
                </span>
                <span className="flex-1 text-[15px] leading-snug font-medium">
                  {option}
                </span>
                {isLocked && isCorrectOpt && (
                  <CheckCircle2 className="w-5 h-5 text-[#157347] shrink-0 mt-0.5" aria-label="Jawaban benar" />
                )}
                {isLocked && isSelected && !isCorrectOpt && (
                  <XCircle className="w-5 h-5 text-[#B4232C] shrink-0 mt-0.5" aria-label="Jawaban salah" />
                )}
              </button>
            );
          })}
        </div>

        {/* Lifelines Toolbar (when unanswered) OR Historical Explanation (when answered) */}
        {!isLocked ? (
          <div className="mt-6 pt-5 border-t border-[#EFECE5] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={useFiftyFifty}
                disabled={lifelines.fiftyFiftyLeft <= 0 || usedFiftyThisQ}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#E2DFD7] bg-[#FFFFFF] text-[#1A2229] hover:border-[#13314A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
              >
                <Scissors className="w-3.5 h-3.5" />
                50:50
                <span className="font-mono-tabular text-[#5B646C]">({lifelines.fiftyFiftyLeft})</span>
              </button>

              <button
                type="button"
                onClick={useHint}
                disabled={lifelines.hintLeft <= 0 || showHint}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#E2DFD7] bg-[#FFFFFF] text-[#1A2229] hover:border-[#13314A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                Petunjuk
                <span className="font-mono-tabular text-[#5B646C]">({lifelines.hintLeft})</span>
              </button>

              <button
                type="button"
                onClick={useExtraTime}
                disabled={lifelines.extraTimeLeft <= 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#E2DFD7] bg-[#FFFFFF] text-[#1A2229] hover:border-[#13314A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                10 Detik
                <span className="font-mono-tabular text-[#5B646C]">({lifelines.extraTimeLeft})</span>
              </button>
            </div>

            <p className="hidden md:block text-xs text-[#5B646C]">
              Pintasan: tombol <span className="font-mono-tabular font-semibold">A–D</span> pilih ·{' '}
              <span className="font-mono-tabular font-semibold">H</span> petunjuk
            </p>
          </div>
        ) : (
          <div
            className={`mt-6 rounded-xl p-5 border animate-view-fade ${
              answeredCorrectly
                ? 'bg-[#E8F5EE] border-[#B7DFC8]'
                : 'bg-[#FBEAEC] border-[#EBC2C6]'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  {answeredCorrectly ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#157347] shrink-0" />
                      <span className="text-sm font-semibold text-[#0F4F31]">
                        Benar! {combo >= 2 ? `Kombo ×${combo} aktif.` : ''}
                      </span>
                    </>
                  ) : isTimeout ? (
                    <>
                      <Clock className="w-4 h-4 text-[#B4232C] shrink-0" />
                      <span className="text-sm font-semibold text-[#7D161D]">
                        Waktu habis — jawaban tepat adalah {OPTION_LETTERS[currentQuestion.correctIndex]}.
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-[#B4232C] shrink-0" />
                      <span className="text-sm font-semibold text-[#7D161D]">
                        Kurang tepat — jawaban benar adalah {OPTION_LETTERS[currentQuestion.correctIndex]}.
                      </span>
                    </>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-[#1A2229]">
                  {currentQuestion.explanation}
                </p>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#13314A] hover:bg-[#0D2437] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {index + 1 >= totalQuestions ? 'Lihat Hasil' : 'Soal Berikutnya'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Interactive Timeline Progress Strip */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5" aria-label="Progres soal">
          {session.questions.map((q, i) => {
            const rec = records[i];
            let barColor = 'bg-[#E2DFD7]';
            if (i === index && !rec) barColor = 'bg-[#13314A]';
            else if (rec?.isCorrect) barColor = 'bg-[#157347]';
            else if (rec && !rec.isCorrect) barColor = 'bg-[#B4232C]';
            return (
              <span
                key={q.id}
                title={`Soal ${i + 1}: ${rec ? (rec.isCorrect ? 'Benar' : 'Salah') : i === index ? 'Aktif' : 'Menunggu'}`}
                className={`h-2 rounded-full transition-all duration-300 ${barColor} ${
                  i === index ? 'w-7' : 'w-3'
                }`}
              />
            );
          })}
        </div>

        <p className="text-xs text-[#5B646C] font-mono-tabular">
          Akurasi sementara: {records.length > 0 ? `${accuracySoFar}%` : '—'}
        </p>
      </div>
    </section>
  );
}
