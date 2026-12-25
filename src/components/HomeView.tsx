import { ArrowRight, Award, Clock, Layers, Play, Trophy } from 'lucide-react';
import { CHAPTERS, HERO_IMAGE_URL } from '../data/questions';
import { getNextRank, getRankForXp } from '../data/ranks';
import { AppView, ChapterId, GameMode, LeaderboardEntry, PlayerProfile } from '../types';
import { ArchivalImage, RankCrest } from './RankCrest';

interface HomeViewProps {
  profile: PlayerProfile;
  leaderboard: LeaderboardEntry[];
  selectedMode: GameMode;
  onSelectMode: (mode: GameMode) => void;
  onUpdateProfile: (name: string, className: string) => void;
  onStartGame: (mode: GameMode, chapterId?: ChapterId) => void;
  onNavigate: (view: AppView) => void;
}

const MODE_OPTIONS: { id: GameMode; label: string; detail: string }[] = [
  { id: 'challenge', label: 'Tantangan 15', detail: '15 soal acak · 20d/soal' },
  { id: 'marathon', label: 'Maraton 32', detail: 'Semua bab · 22d/soal' },
];

const CHAPTER_THEMES: Record<
  ChapterId,
  {
    accent: string;
    softBg: string;
    borderHover: string;
    barColor: string;
  }
> = {
  pergerakan: {
    accent: '#9A6518',
    softBg: '#FCF6E8',
    borderHover: 'hover:border-[#C28A2E]',
    barColor: 'bg-[#C28A2E]',
  },
  jepang: {
    accent: '#1B526B',
    softBg: '#ECF4F7',
    borderHover: 'hover:border-[#1B526B]',
    barColor: 'bg-[#1B526B]',
  },
  proklamasi: {
    accent: '#A6232C',
    softBg: '#FCEFF0',
    borderHover: 'hover:border-[#A6232C]',
    barColor: 'bg-[#A6232C]',
  },
  mempertahankan: {
    accent: '#156648',
    softBg: '#EAF5F0',
    borderHover: 'hover:border-[#156648]',
    barColor: 'bg-[#156648]',
  },
};

export function HomeView({
  profile,
  leaderboard,
  selectedMode,
  onSelectMode,
  onUpdateProfile,
  onStartGame,
  onNavigate,
}: HomeViewProps) {
  const currentRank = getRankForXp(profile.totalXp);
  const nextRank = getNextRank(profile.totalXp);
  const progressPct = nextRank
    ? Math.min(
        100,
        Math.round(((profile.totalXp - currentRank.minXp) / (nextRank.minXp - currentRank.minXp)) * 100)
      )
    : 100;

  const topEntry = leaderboard[0] ?? null;

  return (
    <div className="animate-view-fade">
      {/* Royal Indigo Hero Showcase */}
      <section className="hero-indigo-panel border-b border-[#1D405E]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Luminous Display & Crisp Setup Card */}
            <div className="lg:col-span-6 flex flex-col justify-between py-1">
              <div>
                <p className="text-sm font-bold text-[#E9C97E] tracking-normal mb-4">
                  Sejarah Indonesia · Kelas XI SMA · Semester Genap
                </p>
                <h1
                  className="font-display text-[#FFFFFF] font-semibold tracking-tight leading-[1.08] mb-5"
                  style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.6rem)', textWrap: 'balance' }}
                >
                  Uji Ketajaman Sejarah, Raih Gelar Sejarawan
                </h1>
                <p className="text-[16px] leading-[1.65] text-[#D7E1EA] max-w-[54ch]">
                  Jelajahi kembali perjalanan bangsa dari ikrar Sumpah Pemuda 1928, masa pendudukan Jepang, Proklamasi 1945, hingga pengakuan kedaulatan 1949 dalam kuis interaktif berwaktu dengan sistem skor kombo dan papan peringkat kelas.
                </p>
              </div>

              {/* Elevated Setup Panel */}
              <div className="mt-8 bg-[#FFFFFF] rounded-2xl p-5 sm:p-6 shadow-[0_18px_40px_rgba(6,19,31,0.28)]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  <div>
                    <label
                      htmlFor="player-name"
                      className="block text-xs font-semibold text-[#13314A] mb-1.5"
                    >
                      Nama Pemain
                    </label>
                    <input
                      id="player-name"
                      type="text"
                      maxLength={28}
                      value={profile.name}
                      onChange={(e) => onUpdateProfile(e.target.value, profile.className)}
                      placeholder="Contoh: Raka Pratama"
                      className="w-full h-11 px-3.5 text-sm bg-[#F6F5F1] border border-[#DFDBD1] rounded-lg text-[#1A2229] placeholder:text-[#868E96] focus:outline-none focus:border-[#13314A] focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="player-class"
                      className="block text-xs font-semibold text-[#13314A] mb-1.5"
                    >
                      Kelas
                    </label>
                    <input
                      id="player-class"
                      type="text"
                      maxLength={18}
                      value={profile.className}
                      onChange={(e) => onUpdateProfile(profile.name, e.target.value)}
                      placeholder="Contoh: XI IPA 2"
                      className="w-full h-11 px-3.5 text-sm bg-[#F6F5F1] border border-[#DFDBD1] rounded-lg text-[#1A2229] placeholder:text-[#868E96] focus:outline-none focus:border-[#13314A] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div
                    role="group"
                    aria-label="Pilih mode permainan"
                    className="inline-flex items-center gap-1 p-1 bg-[#EFECE5] rounded-lg"
                  >
                    {MODE_OPTIONS.map((opt) => {
                      const active = selectedMode === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onSelectMode(opt.id)}
                          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#13314A] text-white shadow-sm'
                              : 'text-[#5B646C] hover:text-[#1A2229]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartGame(selectedMode === 'chapter' ? 'challenge' : selectedMode)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#132535] bg-gradient-to-r from-[#E6BD62] to-[#CFA03F] hover:from-[#ECC978] hover:to-[#D8AB4E] shadow-[0_6px_18px_rgba(207,160,63,0.34)] active:scale-[0.98] rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99733]"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Mulai Permainan
                  </button>
                </div>

                <p className="mt-3 text-xs text-[#5B646C]">
                  {selectedMode === 'marathon'
                    ? '32 soal lengkap lintas 4 bab · 22 detik per soal · Peluang XP maksimal'
                    : '15 soal seimbang lintas 4 bab · 20 detik per soal · 3 alat bantu aktif'}
                </p>
              </div>
            </div>

            {/* Right Column: Hero Archival Plate */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] lg:min-h-full rounded-2xl overflow-hidden bg-[#0E2233] ring-1 ring-[#E6C068]/30 shadow-[0_22px_48px_rgba(6,19,31,0.36)]">
                <ArchivalImage
                  src={HERO_IMAGE_URL}
                  alt="Kompas kuningan, astrolab, dan peta kuno Nusantara di atas meja indigo"
                  fallbackTitle="Atlas Sejarah Nusantara 1928–1949"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A1B2B]/90 via-[#0A1B2B]/18 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
                  <p className="text-xs font-medium text-[#E9C97E] mb-1.5">
                    Arsip Kurikulum Merdeka · 1928 – 1949
                  </p>
                  <p className="font-display text-xl sm:text-2xl font-medium leading-snug max-w-[34ch]">
                    Empat bab utama, tiga puluh dua soal terverifikasi, enam tingkat pangkat sejarawan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width Jewel-Tinted Stat & Rank Strip */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 -mt-6 sm:-mt-7 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-[#FFFFFF] to-[#EDF3F8] border border-[#D4E0EA] rounded-2xl p-5 flex items-center gap-3.5 shadow-[0_8px_24px_rgba(19,49,74,0.06)]">
            <RankCrest rank={currentRank} size="md" />
            <div className="min-w-0">
              <p className="text-xs text-[#4C6275] font-medium">Pangkat Saat Ini</p>
              <p className="text-sm font-semibold text-[#13314A] truncate">
                {currentRank.title}
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="w-24 h-1.5 rounded-full bg-[#D9E3EC] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${progressPct}%`, backgroundColor: currentRank.accentHex }}
                  />
                </div>
                <span className="font-mono-tabular text-[11px] font-medium text-[#4C6275]">
                  {profile.totalXp} XP
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#FFFFFF] to-[#FDF6E7] border border-[#ECDCBA] rounded-2xl p-5 flex items-center gap-3.5 shadow-[0_8px_24px_rgba(181,129,34,0.08)]">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#C9942A] to-[#9C6B14] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#7D6333] font-medium">Rekor Skor Terbaik</p>
              <p className="font-mono-tabular text-xl font-semibold text-[#1A2229]">
                {profile.bestScore.toLocaleString('id-ID')}
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#FFFFFF] to-[#ECF5F1] border border-[#C9E1D6] rounded-2xl p-5 flex items-center gap-3.5 shadow-[0_8px_24px_rgba(21,115,71,0.07)]">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1C8554] to-[#125A38] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#33664F] font-medium">Sesi Diselesaikan</p>
              <p className="font-mono-tabular text-xl font-semibold text-[#1A2229]">
                {profile.gamesPlayed}
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#FFFFFF] to-[#FCEFF0] border border-[#EBCFD2] rounded-2xl p-5 flex items-center gap-3.5 shadow-[0_8px_24px_rgba(180,35,44,0.07)]">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#C93640] to-[#991C24] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Award className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-[#823A40] font-medium">Peringkat #1 Lokal</p>
              <p className="text-sm font-semibold text-[#1A2229] truncate">
                {topEntry ? `${topEntry.playerName} (${topEntry.score.toLocaleString('id-ID')})` : 'Belum ada catatan'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter Showcase Section */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#9A6518] mb-1.5">Materi Semester Genap</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#13314A] tracking-tight">
              Pilih Bab untuk Latihan Terfokus
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('chapters')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#13314A] hover:text-[#A6232C] transition-colors cursor-pointer"
          >
            Lihat semua bab
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CHAPTERS.map((chapter) => {
            const best = profile.chapterBest[chapter.id] ?? 0;
            const theme = CHAPTER_THEMES[chapter.id];
            return (
              <article
                key={chapter.id}
                onClick={() => onStartGame('chapter', chapter.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onStartGame('chapter', chapter.id);
                  }
                }}
                className={`group flex flex-col bg-[#FFFFFF] border border-[#E2DFD7] ${theme.borderHover} rounded-2xl overflow-hidden shadow-[0_6px_20px_rgba(19,49,74,0.045)] hover:shadow-[0_14px_30px_rgba(19,49,74,0.11)] transition-all duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13314A]`}
              >
                <div className={`h-1.5 w-full ${theme.barColor}`} aria-hidden="true" />
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE5]">
                  <ArchivalImage
                    src={chapter.imageUrl}
                    alt={chapter.imageAlt}
                    cropFrame={chapter.cropFrame}
                    fallbackTitle={chapter.shortTitle}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs mb-2">
                      <span
                        className="font-mono-tabular font-semibold"
                        style={{ color: theme.accent }}
                      >
                        Bab {chapter.number}
                      </span>
                      <span className="text-[#B3ACA0]" aria-hidden="true">·</span>
                      <span className="font-mono-tabular text-[#5B646C]">{chapter.period}</span>
                    </div>
                    <h3 className="font-display text-[19px] font-semibold text-[#1A2229] group-hover:text-[#13314A] leading-snug mb-2">
                      {chapter.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#5B646C] line-clamp-3">
                      {chapter.summary}
                    </p>
                  </div>

                  <div
                    className="mt-5 -mx-5 -mb-5 px-5 py-3.5 border-t border-[#ECE9E1] flex items-center justify-between text-xs"
                    style={{ backgroundColor: theme.softBg }}
                  >
                    <span className="inline-flex items-center gap-1.5 text-[#4A535B] font-mono-tabular">
                      <Clock className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                      {best > 0 ? `Terbaik ${best}` : '8 soal latihan'}
                    </span>
                    <span
                      className="font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                      style={{ color: theme.accent }}
                    >
                      Mulai
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
