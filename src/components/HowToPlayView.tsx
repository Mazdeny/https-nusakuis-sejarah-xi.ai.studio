import { Clock, Flame, Keyboard, Lightbulb, Play, Plus, Scissors, Trophy } from 'lucide-react';
import { GameMode } from '../types';

interface HowToPlayViewProps {
  onStartQuiz: (mode: GameMode) => void;
}

export function HowToPlayView({ onStartQuiz }: HowToPlayViewProps) {
  return (
    <section className="max-w-[960px] mx-auto px-5 sm:px-8 py-10 sm:py-14 animate-view-fade">
      <div className="pb-6 mb-10 border-b border-[#E2DFD7]">
        <p className="text-sm font-medium text-[#5B646C] mb-2">Panduan Permainan</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#13314A] tracking-tight">
          Aturan Skor, Alat Bantu &amp; Sistem Ranking
        </h1>
      </div>

      {/* Scoring Formula */}
      <div className="bg-[#FFFFFF] border border-[#E2DFD7] rounded-2xl p-6 sm:p-8 mb-6">
        <h2 className="font-display text-xl font-semibold text-[#13314A] mb-5">
          Cara Menghitung Skor
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <div className="w-10 h-10 rounded-lg bg-[#E8EEF3] text-[#13314A] flex items-center justify-center mb-3">
              <Trophy className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-[#1A2229] mb-1">Poin Dasar Tingkat</h3>
            <p className="text-sm leading-relaxed text-[#5B646C]">
              Soal Mudah bernilai <span className="font-mono-tabular font-semibold">100</span>, Sedang{' '}
              <span className="font-mono-tabular font-semibold">130</span>, dan Sulit{' '}
              <span className="font-mono-tabular font-semibold">160</span> poin.
            </p>
          </div>

          <div>
            <div className="w-10 h-10 rounded-lg bg-[#E8F5EE] text-[#157347] flex items-center justify-center mb-3">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-[#1A2229] mb-1">Bonus Kecepatan</h3>
            <p className="text-sm leading-relaxed text-[#5B646C]">
              Makin cepat menjawab benar, makin besar bonus tambahan hingga{' '}
              <span className="font-mono-tabular font-semibold">+60</span> poin per nomor.
            </p>
          </div>

          <div>
            <div className="w-10 h-10 rounded-lg bg-[#FAF2E1] text-[#B58122] flex items-center justify-center mb-3">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-[#1A2229] mb-1">Kombo Beruntun</h3>
            <p className="text-sm leading-relaxed text-[#5B646C]">
              Setiap jawaban benar beruntun memberi tambahan{' '}
              <span className="font-mono-tabular font-semibold">+25</span> poin berjenjang hingga maksimal{' '}
              <span className="font-mono-tabular font-semibold">+125</span>.
            </p>
          </div>
        </div>
      </div>

      {/* Lifelines */}
      <div className="bg-[#FFFFFF] border border-[#E2DFD7] rounded-2xl p-6 sm:p-8 mb-6">
        <h2 className="font-display text-xl font-semibold text-[#13314A] mb-5">
          Tiga Alat Bantu (Lifeline)
        </h2>
        <div className="divide-y divide-[#EFECE5]">
          <div className="py-3.5 first:pt-0 flex items-start gap-3.5">
            <Scissors className="w-5 h-5 text-[#13314A] mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#1A2229]">50:50</p>
              <p className="text-sm text-[#5B646C]">
                Menyembunyikan dua pilihan jawaban yang keliru agar Anda dapat fokus pada dua opsi tersisa.
              </p>
            </div>
          </div>
          <div className="py-3.5 flex items-start gap-3.5">
            <Lightbulb className="w-5 h-5 text-[#B58122] mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#1A2229]">Petunjuk Sejarah</p>
              <p className="text-sm text-[#5B646C]">
                Menampilkan petunjuk konteks tokoh atau peristiwa. Menggunakan petunjuk menyesuaikan poin dasar menjadi 75%.
              </p>
            </div>
          </div>
          <div className="py-3.5 last:pb-0 flex items-start gap-3.5">
            <Plus className="w-5 h-5 text-[#157347] mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#1A2229]">+10 Detik</p>
              <p className="text-sm text-[#5B646C]">
                Menambah waktu hitung mundur sebesar 10 detik untuk soal yang sedang Anda kerjakan.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Keyboard Shortcuts */}
      <div className="bg-[#FFFFFF] border border-[#E2DFD7] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-start gap-3.5">
          <Keyboard className="w-5 h-5 text-[#13314A] mt-0.5 shrink-0" />
          <div>
            <h2 className="font-display text-lg font-semibold text-[#13314A] mb-1">
              Pintasan Papan Ketik
            </h2>
            <p className="text-sm text-[#5B646C]">
              Gunakan <span className="font-mono-tabular font-semibold text-[#1A2229]">A–D</span> atau{' '}
              <span className="font-mono-tabular font-semibold text-[#1A2229]">1–4</span> untuk menjawab,{' '}
              <span className="font-mono-tabular font-semibold text-[#1A2229]">H</span> untuk petunjuk, dan{' '}
              <span className="font-mono-tabular font-semibold text-[#1A2229]">Enter</span> untuk soal berikutnya.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onStartQuiz('challenge')}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#13314A] hover:bg-[#0D2437] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" />
          Coba Sekarang
        </button>
      </div>
    </section>
  );
}
