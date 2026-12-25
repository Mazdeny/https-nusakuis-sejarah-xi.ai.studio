import { useMemo, useState } from 'react';
import { Award, Play, Trash2, Trophy } from 'lucide-react';
import {
  getModeLabel,
  getRankForXp,
  RANK_TIERS,
} from '../data/ranks';
import { GameMode, LeaderboardEntry, PlayerProfile } from '../types';
import { RankCrest } from './RankCrest';

interface LeaderboardViewProps {
  profile: PlayerProfile;
  entries: LeaderboardEntry[];
  onStartQuiz: (mode: GameMode) => void;
  onResetRecords: () => void;
}

type ModeFilter = 'all' | 'challenge' | 'marathon' | 'chapter';

const FILTERS: { id: ModeFilter; label: string }[] = [
  { id: 'all', label: 'Semua Mode' },
  { id: 'challenge', label: 'Tantangan 15' },
  { id: 'marathon', label: 'Maraton 32' },
  { id: 'chapter', label: 'Latihan Bab' },
];

export function LeaderboardView({
  profile,
  entries,
  onStartQuiz,
  onResetRecords,
}: LeaderboardViewProps) {
  const [filter, setFilter] = useState<ModeFilter>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const currentRank = getRankForXp(profile.totalXp);

  const filteredEntries = useMemo(() => {
    const base = filter === 'all' ? entries : entries.filter((e) => e.mode === filter);
    return [...base].sort((a, b) => b.score - a.score || b.accuracy - a.accuracy);
  }, [entries, filter]);

  const podium = filteredEntries.length >= 3 ? filteredEntries.slice(0, 3) : [];

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  return (
    <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 sm:py-14 animate-view-fade">
      {/* Royal Indigo Header Banner */}
      <div className="hero-indigo-panel rounded-2xl p-6 sm:p-9 mb-10 flex flex-wrap items-end justify-between gap-6 shadow-[0_14px_34px_rgba(16,43,67,0.2)]">
        <div>
          <p className="text-sm font-medium text-[#E9C97E] mb-2">
            Sistem Ranking · Tersimpan di Perangkat Ini
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
            Papan Peringkat &amp; Pangkat Sejarawan
          </h1>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {entries.length > 0 && !confirmClear && (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-white/10 border border-white/25 hover:bg-[#B4232C] hover:border-[#B4232C] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Hapus Riwayat
            </button>
          )}
          <button
            type="button"
            onClick={() => onStartQuiz('challenge')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#132535] bg-gradient-to-r from-[#E6BD62] to-[#CFA03F] hover:from-[#ECC978] hover:to-[#D8AB4E] rounded-lg transition-all whitespace-nowrap cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            Kejar Skor Baru
          </button>
        </div>
      </div>

      {/* Inline Clear Confirmation */}
      {confirmClear && (
        <div className="mb-8 bg-[#FFFFFF] border border-[#B4232C]/40 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 animate-view-fade">
          <p className="text-sm text-[#1A2229]">
            Hapus seluruh catatan papan peringkat dan reset XP lokal di perangkat ini?
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmClear(false)}
              className="px-4 py-2 text-xs font-semibold text-[#1A2229] bg-[#EFECE5] hover:bg-[#E2DFD7] rounded-lg cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmClear(false);
                onResetRecords();
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#B4232C] hover:bg-[#931C23] rounded-lg cursor-pointer"
            >
              Ya, Hapus Semua
            </button>
          </div>
        </div>
      )}

      {/* Pangkat Sejarawan Ladder */}
      <div className="mb-12">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#13314A]">
            Jenjang Pangkat Sejarawan
          </h2>
          <p className="text-xs text-[#5B646C] font-mono-tabular">
            Posisi Anda: {currentRank.title} ({profile.totalXp.toLocaleString('id-ID')} XP)
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {RANK_TIERS.map((tier) => {
            const unlocked = profile.totalXp >= tier.minXp;
            const isCurrent = tier.level === currentRank.level;
            return (
              <div
                key={tier.id}
                style={
                  isCurrent
                    ? {
                        background: `linear-gradient(135deg, #FFFFFF 0%, ${tier.softBgHex} 100%)`,
                        borderColor: tier.accentHex,
                      }
                    : undefined
                }
                className={`rounded-xl p-5 border flex items-start gap-4 transition-all ${
                  isCurrent
                    ? 'shadow-[0_10px_24px_rgba(19,49,74,0.09)]'
                    : unlocked
                    ? 'bg-[#FFFFFF] border-[#E2DFD7]'
                    : 'bg-[#FFFFFF]/70 border-[#E2DFD7] opacity-80'
                }`}
              >
                <RankCrest rank={tier} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs text-[#5B646C] font-medium">
                      {tier.subtitle}
                    </span>
                    <span
                      className="font-mono-tabular text-xs font-semibold"
                      style={{ color: unlocked ? tier.accentHex : '#5B646C' }}
                    >
                      {tier.minXp.toLocaleString('id-ID')} XP
                    </span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#1A2229]">
                    {tier.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5B646C]">
                    {tier.description}
                  </p>
                  {isCurrent && (
                    <p
                      className="mt-2 text-xs font-semibold"
                      style={{ color: tier.accentHex }}
                    >
                      Pangkat aktif Anda
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter Bar & Leaderboard */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#13314A]">
            Catatan Skor Terbaik
          </h2>

          <div
            role="group"
            aria-label="Filter mode papan peringkat"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE5] rounded-lg"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-[#13314A] shadow-sm'
                      : 'text-[#5B646C] hover:text-[#1A2229]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredEntries.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#E2DFD7] rounded-2xl p-12 text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#EFECE5] text-[#5B646C] flex items-center justify-center">
              <Trophy className="w-7 h-7" />
            </div>
            <h3 className="font-display text-xl font-semibold text-[#13314A] mb-2">
              Belum ada skor tercatat
            </h3>
            <p className="text-sm text-[#5B646C] max-w-md mx-auto mb-6">
              Selesaikan satu sesi kuis untuk mencatat nama, kelas, skor, akurasi, dan peringkat Anda secara otomatis di sini.
            </p>
            <button
              type="button"
              onClick={() => onStartQuiz('challenge')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#13314A] hover:bg-[#0D2437] rounded-lg transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              Mulai Kuis Pertama
            </button>
          </div>
        ) : (
          <>
            {/* Top 3 Podium (shown when >= 3 runs match filter) */}
            {podium.length === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {[
                  { item: podium[1], place: 2, accent: '#5B646C', soft: '#EFECE5', label: 'Peringkat 2' },
                  { item: podium[0], place: 1, accent: '#B58122', soft: '#FAF2E1', label: 'Peringkat 1' },
                  { item: podium[2], place: 3, accent: '#8F5B3A', soft: '#F4EBE5', label: 'Peringkat 3' },
                ].map(({ item, place, accent, soft, label }) => (
                  <div
                    key={item.id}
                    className={`rounded-2xl p-6 border bg-[#FFFFFF] flex flex-col justify-between ${
                      place === 1 ? 'border-[#B58122] md:-translate-y-1.5' : 'border-[#E2DFD7]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span
                        style={{ color: accent, backgroundColor: soft }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold"
                      >
                        <Award className="w-3.5 h-3.5" />
                        {label}
                      </span>
                      <span className="font-mono-tabular text-xs font-semibold text-[#5B646C]">
                        Nilai {item.grade}
                      </span>
                    </div>

                    <div>
                      <p className="font-display text-xl font-semibold text-[#1A2229] truncate">
                        {item.playerName}
                      </p>
                      <p className="text-xs text-[#5B646C] mt-0.5 truncate">
                        {item.className} · {getModeLabel(item.mode, item.chapterId)}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#EFECE5] flex items-baseline justify-between">
                      <span className="font-mono-tabular text-2xl font-semibold text-[#13314A]">
                        {item.score.toLocaleString('id-ID')}
                      </span>
                      <span className="font-mono-tabular text-xs text-[#5B646C]">
                        {item.accuracy}% · ×{item.maxCombo}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Full Tabular Ranking Table */}
            <div className="bg-[#FFFFFF] border border-[#E2DFD7] rounded-2xl overflow-x-auto">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2DFD7] text-xs font-semibold text-[#5B646C]">
                    <th className="py-3.5 px-5 w-20">Peringkat</th>
                    <th className="py-3.5 px-4">Pemain</th>
                    <th className="py-3.5 px-4">Mode</th>
                    <th className="py-3.5 px-4 text-right">Skor</th>
                    <th className="py-3.5 px-4 text-right">Akurasi</th>
                    <th className="py-3.5 px-4 text-right">Kombo</th>
                    <th className="py-3.5 px-4 text-center">Nilai</th>
                    <th className="py-3.5 px-5 text-right">Tanggal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE5] text-sm">
                  {filteredEntries.map((entry, idx) => (
                    <tr
                      key={entry.id}
                      className="hover:bg-[#F6F5F1] transition-colors"
                    >
                      <td className="py-3.5 px-5 font-mono-tabular font-semibold text-[#13314A]">
                        #{idx + 1}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-[#1A2229]">{entry.playerName}</p>
                        <p className="text-xs text-[#5B646C]">
                          {entry.className} · {entry.rankTitle}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#5B646C]">
                        {getModeLabel(entry.mode, entry.chapterId)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-tabular font-semibold text-[#13314A]">
                        {entry.score.toLocaleString('id-ID')}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-tabular text-[#1A2229]">
                        {entry.accuracy}%
                        <span className="text-xs text-[#5B646C] ml-1">
                          ({entry.correctCount}/{entry.totalQuestions})
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-tabular text-[#B58122] font-medium">
                        ×{entry.maxCombo}
                      </td>
                      <td className="py-3.5 px-4 text-center font-display font-bold text-[#13314A]">
                        {entry.grade}
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono-tabular text-xs text-[#5B646C]">
                        {formatDate(entry.dateIso)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
