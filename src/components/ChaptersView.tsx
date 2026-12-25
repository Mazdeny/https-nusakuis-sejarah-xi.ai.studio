import { ArrowRight, Play, RotateCcw } from 'lucide-react';
import { CHAPTERS, QUESTIONS } from '../data/questions';
import { ChapterId, GameMode, PlayerProfile } from '../types';
import { ArchivalImage } from './RankCrest';

interface ChaptersViewProps {
  profile: PlayerProfile;
  onStartGame: (mode: GameMode, chapterId?: ChapterId) => void;
}

const CHAPTER_ACCENTS: Record<ChapterId, { color: string; softBg: string; hoverBtn: string }> = {
  pergerakan: { color: '#9A6518', softBg: '#FCF6E8', hoverBtn: 'hover:bg-[#7D5112]' },
  jepang: { color: '#1B526B', softBg: '#ECF4F7', hoverBtn: 'hover:bg-[#133D50]' },
  proklamasi: { color: '#A6232C', softBg: '#FCEFF0', hoverBtn: 'hover:bg-[#821A22]' },
  mempertahankan: { color: '#156648', softBg: '#EAF5F0', hoverBtn: 'hover:bg-[#0E4B35]' },
};

export function ChaptersView({ profile, onStartGame }: ChaptersViewProps) {
  return (
    <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 sm:py-14 animate-view-fade">
      <div className="hero-indigo-panel rounded-2xl p-6 sm:p-9 mb-10 flex flex-wrap items-end justify-between gap-6 shadow-[0_14px_34px_rgba(16,43,67,0.2)]">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#E9C97E] mb-2">
            Kurikulum Kelas XI · Semester Genap
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Pilih Bab atau Uji Seluruh Semester
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#D7E1EA]">
            Fokus kuasai satu periode sejarah secara mendalam (8 soal per bab), atau langsung uji ketahanan Anda lewat mode Tantangan dan Maraton lintas bab.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onStartGame('challenge')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#132535] bg-gradient-to-r from-[#E6BD62] to-[#CFA03F] hover:from-[#ECC978] hover:to-[#D8AB4E] rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            Tantangan 15
          </button>
          <button
            type="button"
            onClick={() => onStartGame('marathon')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-white/12 border border-white/25 hover:bg-white/20 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Maraton 32
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CHAPTERS.map((chapter) => {
          const chapterQuestions = QUESTIONS.filter((q) => q.chapterId === chapter.id);
          const easy = chapterQuestions.filter((q) => q.difficulty === 'Mudah').length;
          const medium = chapterQuestions.filter((q) => q.difficulty === 'Sedang').length;
          const hard = chapterQuestions.filter((q) => q.difficulty === 'Sulit').length;
          const best = profile.chapterBest[chapter.id] ?? 0;
          const accent = CHAPTER_ACCENTS[chapter.id];

          return (
            <article
              key={chapter.id}
              className="group bg-[#FFFFFF] border border-[#E2DFD7] hover:border-[#13314A] rounded-2xl overflow-hidden flex flex-col sm:flex-row shadow-[0_6px_20px_rgba(19,49,74,0.045)] hover:shadow-[0_14px_30px_rgba(19,49,74,0.1)] transition-all"
            >
              <div className="sm:w-52 aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#EFECE5] shrink-0">
                <ArchivalImage
                  src={chapter.imageUrl}
                  alt={chapter.imageAlt}
                  cropFrame={chapter.cropFrame}
                  fallbackTitle={chapter.shortTitle}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#5B646C] mb-2">
                    <span
                      className="font-mono-tabular font-semibold"
                      style={{ color: accent.color }}
                    >
                      Bab {chapter.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{chapter.period}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{chapterQuestions.length} soal</span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-[#1A2229] leading-snug mb-2">
                    {chapter.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#5B646C] mb-4">
                    {chapter.summary}
                  </p>
                  <p className="text-xs text-[#5B646C] font-mono-tabular">
                    Mudah: {easy} · Sedang: {medium} · Sulit: {hard}
                  </p>
                </div>

                <div
                  className="mt-5 -mx-6 -mb-6 px-6 py-3.5 border-t border-[#ECE9E1] flex items-center justify-between gap-4"
                  style={{ backgroundColor: accent.softBg }}
                >
                  <div className="text-xs text-[#4A535B]">
                    {best > 0 ? (
                      <>
                        Rekor terbaik:{' '}
                        <span className="font-mono-tabular font-semibold text-[#1A2229]">
                          {best.toLocaleString('id-ID')}
                        </span>
                      </>
                    ) : (
                      'Belum pernah dimainkan'
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartGame('chapter', chapter.id)}
                    style={{ backgroundColor: accent.color }}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white ${accent.hoverBtn} rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer`}
                  >
                    Mainkan Bab
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
