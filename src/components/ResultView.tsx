import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Flame,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  computeGrade,
  getGradeLabel,
  getModeLabel,
  getNextRank,
  getRankForXp,
} from '../data/ranks';
import {
  AnsweredRecord,
  ChapterId,
  GameMode,
  PlayerProfile,
} from '../types';
import { RankCrest } from './RankCrest';

interface ResultViewProps {
  mode: GameMode;
  chapterId?: ChapterId;
  records: AnsweredRecord[];
  finalScore: number;
  maxCombo: number;
  xpEarned: number;
  previousXp: number;
  leaderboardRank: number;
  profile: PlayerProfile;
  onPlayAgain: () => void;
  onViewLeaderboard: () => void;
  onGoHome: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function ResultView({
  mode,
  chapterId,
  records,
  finalScore,
  maxCombo,
  xpEarned,
  previousXp,
  leaderboardRank,
  profile,
  onPlayAgain,
  onViewLeaderboard,
  onGoHome,
}: ResultViewProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const [showReview, setShowReview] = useState(false);

  const totalQuestions = records.length;
  const correctCount = records.filter((r) => r.isCorrect).length;
  const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const avgTimeSec =
    totalQuestions > 0
      ? Number((records.reduce((acc, r) => acc + r.timeSpentSec, 0) / totalQuestions).toFixed(1))
      : 0;
  const grade = computeGrade(accuracy);

  const oldRank = getRankForXp(previousXp);
  const newRank = getRankForXp(profile.totalXp);
  const nextRank = getNextRank(profile.totalXp);
  const rankedUp = newRank.level > oldRank.level;

  const progressPct = nextRank
    ? Math.min(
        100,
        Math.round(((profile.totalXp - newRank.minXp) / (nextRank.minXp - newRank.minXp)) * 100)
      )
    : 100;

  // Smooth count-up animation for final score
  useEffect(() => {
    if (finalScore === 0) return;
    let frame = 0;
    const totalFrames = 36;
    const raf = () => {
      frame += 1;
      const t = 1 - Math.pow(1 - frame / totalFrames, 3);
      setAnimatedScore(Math.round(finalScore * t));
      if (frame < totalFrames) {
        id = window.requestAnimationFrame(raf);
      }
    };
    let id = window.requestAnimationFrame(raf);
    return () => window.cancelAnimationFrame(id);
  }, [finalScore]);

  const gradeColor =
    grade === 'S' || grade === 'A'
      ? { text: '#157347', bg: '#E8F5EE' }
      : grade === 'B'
      ? { text: '#13314A', bg: '#E8EEF3' }
      : grade === 'C'
      ? { text: '#8E5F0F', bg: '#FAF2E1' }
      : { text: '#B4232C', bg: '#FBEAEC' };

  return (
    <section className="max-w-[960px] mx-auto px-5 sm:px-8 py-10 sm:py-14 animate-view-fade">
      {/* Rank-Up Banner */}
      {rankedUp && (
        <div className="mb-6 bg-[#FAF2E1] border border-[#E5C98B] rounded-2xl px-6 py-4 flex items-center gap-4 animate-rank-glow">
          <RankCrest rank={newRank} size="md" />
          <div>
            <p className="text-xs font-semibold text-[#8E5F0F]">Kenaikan Pangkat Sejarawan</p>
            <p className="font-display text-xl font-semibold text-[#1A2229]">
              Selamat! Anda kini menyandang gelar {newRank.title}
            </p>
          </div>
        </div>
      )}

      {/* Primary Score Card */}
      <div className="bg-[#FFFFFF] border border-[#E2DFD7] rounded-2xl p-6 sm:p-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#EFECE5]">
          <div>
            <p className="text-xs font-medium text-[#5B646C] mb-2">
              {getModeLabel(mode, chapterId)} · {profile.name || 'Pemain'} · {profile.className}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#13314A] tracking-tight mb-2">
              Sesi Selesai
            </h1>
            <p className="text-sm text-[#5B646C]">
              Tercatat di peringkat{' '}
              <span className="font-mono-tabular font-semibold text-[#13314A]">
                #{leaderboardRank}
              </span>{' '}
              pada papan peringkat lokal dengan tambahan{' '}
              <span className="font-mono-tabular font-semibold text-[#157347]">
                +{xpEarned} XP
              </span>
              .
            </p>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <div className="text-right">
              <p className="text-xs text-[#5B646C] mb-1">Total Skor</p>
              <p className="font-mono-tabular text-4xl sm:text-5xl font-semibold text-[#13314A] leading-none">
                {animatedScore.toLocaleString('id-ID')}
              </p>
            </div>
            <div
              style={{ backgroundColor: gradeColor.bg, color: gradeColor.text }}
              className="w-20 h-20 rounded-2xl flex flex-col items-center justify-center shrink-0"
            >
              <span className="font-display text-3xl font-bold leading-none">{grade}</span>
              <span className="text-[11px] font-semibold mt-1">{getGradeLabel(grade)}</span>
            </div>
          </div>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-7 border-b border-[#EFECE5]">
          <div>
            <p className="text-xs text-[#5B646C] mb-1.5 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#157347]" />
              Jawaban Benar
            </p>
            <p className="font-mono-tabular text-2xl font-semibold text-[#1A2229]">
              {correctCount}/{totalQuestions}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#5B646C] mb-1.5 flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-[#B58122]" />
              Akurasi
            </p>
            <p className="font-mono-tabular text-2xl font-semibold text-[#1A2229]">
              {accuracy}%
            </p>
          </div>

          <div>
            <p className="text-xs text-[#5B646C] mb-1.5 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#B4232C]" />
              Kombo Tertinggi
            </p>
            <p className="font-mono-tabular text-2xl font-semibold text-[#1A2229]">
              ×{maxCombo}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#5B646C] mb-1.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#13314A]" />
              Rata-rata Waktu
            </p>
            <p className="font-mono-tabular text-2xl font-semibold text-[#1A2229]">
              {avgTimeSec}d
            </p>
          </div>
        </div>

        {/* Rank Progression Bar */}
        <div className="py-7 border-b border-[#EFECE5] flex flex-col sm:flex-row sm:items-center gap-5">
          <RankCrest rank={newRank} size="lg" />
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <div>
                <span className="text-xs text-[#5B646C]">{newRank.subtitle}</span>
                <h2 className="font-display text-xl font-semibold text-[#13314A]">
                  {newRank.title}
                </h2>
              </div>
              <span className="font-mono-tabular text-sm font-semibold text-[#1A2229]">
                {profile.totalXp.toLocaleString('id-ID')} XP
                {nextRank && (
                  <span className="text-[#5B646C] font-normal">
                    {' '}
                    / {nextRank.minXp.toLocaleString('id-ID')} XP
                  </span>
                )}
              </span>
            </div>

            <div className="h-3 w-full rounded-full bg-[#EFECE5] overflow-hidden">
              <div
                className="h-full rounded-full animate-progress-origin"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: newRank.accentHex,
                }}
              />
            </div>

            <p className="mt-2 text-xs text-[#5B646C]">
              {nextRank
                ? `${(nextRank.minXp - profile.totalXp).toLocaleString('id-ID')} XP lagi menuju pangkat ${nextRank.title}.`
                : 'Anda telah mencapai pangkat tertinggi Sejarawan Nusantara!'}
            </p>
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="pt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onPlayAgain}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#13314A] hover:bg-[#0D2437] rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Main Lagi
            </button>
            <button
              type="button"
              onClick={onViewLeaderboard}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#13314A] bg-[#F6F5F1] border border-[#E2DFD7] hover:border-[#13314A] rounded-lg transition-colors cursor-pointer"
            >
              Lihat Peringkat
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onGoHome}
            className="text-sm font-medium text-[#5B646C] hover:text-[#13314A] transition-colors cursor-pointer"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>

      {/* Expandable Detailed Answer Review */}
      <div className="mt-6 bg-[#FFFFFF] border border-[#E2DFD7] rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setShowReview((prev) => !prev)}
          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-[#F6F5F1] transition-colors cursor-pointer"
        >
          <div>
            <p className="text-sm font-semibold text-[#13314A]">
              Ulasan Pembahasan Lengkap ({records.length} soal)
            </p>
            <p className="text-xs text-[#5B646C]">
              Tinjau kembali jawaban Anda beserta penjelasan sejarah tiap nomor.
            </p>
          </div>
          {showReview ? (
            <ChevronUp className="w-5 h-5 text-[#5B646C] shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-[#5B646C] shrink-0" />
          )}
        </button>

        {showReview && (
          <div className="border-t border-[#EFECE5] divide-y divide-[#EFECE5]">
            {records.map((rec, i) => (
              <div key={rec.question.id} className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-tabular font-semibold text-[#13314A]">
                      No. {i + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular text-[#5B646C]">
                      {rec.question.yearLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    {rec.isCorrect ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#157347]">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Benar (+{rec.pointsEarned})
                      </span>
                    ) : rec.isTimeout ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#B4232C]">
                        <Clock className="w-3.5 h-3.5" /> Waktu Habis
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#B4232C]">
                        <XCircle className="w-3.5 h-3.5" /> Kurang Tepat
                      </span>
                    )}
                  </div>
                  <span className="font-mono-tabular text-[#5B646C]">
                    {rec.timeSpentSec} detik
                  </span>
                </div>

                <p className="font-display text-base font-semibold text-[#1A2229] mb-2">
                  {rec.question.question}
                </p>

                <p className="text-sm text-[#157347] mb-1">
                  Jawaban benar:{' '}
                  <strong>
                    {OPTION_LETTERS[rec.question.correctIndex]}.{' '}
                    {rec.question.options[rec.question.correctIndex]}
                  </strong>
                </p>
                {!rec.isCorrect && rec.selectedIndex !== null && (
                  <p className="text-sm text-[#B4232C] mb-1">
                    Pilihan Anda: {OPTION_LETTERS[rec.selectedIndex]}.{' '}
                    {rec.question.options[rec.selectedIndex]}
                  </p>
                )}
                <p className="text-sm leading-relaxed text-[#5B646C] mt-2">
                  {rec.question.explanation}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
