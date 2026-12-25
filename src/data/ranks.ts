import { ChapterId, LeaderboardEntry, PlayerProfile, RankTier } from '../types';

export const RANK_TIERS: RankTier[] = [
  {
    id: 'penjelajah',
    level: 1,
    title: 'Penjelajah Arsip',
    subtitle: 'Tingkat I',
    minXp: 0,
    accentHex: '#5B646C',
    softBgHex: '#EFECE5',
    description: 'Langkah awal menyusuri catatan sejarah bangsa Indonesia.',
  },
  {
    id: 'juru-tulis',
    level: 2,
    title: 'Juru Tulis',
    subtitle: 'Tingkat II',
    minXp: 400,
    accentHex: '#13314A',
    softBgHex: '#E8EEF3',
    description: 'Mulai menguasai kronologi peristiwa pergerakan nasional.',
  },
  {
    id: 'peneliti-muda',
    level: 3,
    title: 'Peneliti Muda',
    subtitle: 'Tingkat III',
    minXp: 1100,
    accentHex: '#157347',
    softBgHex: '#E8F5EE',
    description: 'Tangkas menghubungkan sebab-akibat sejarah era pendudukan Jepang.',
  },
  {
    id: 'sejarawan',
    level: 4,
    title: 'Sejarawan Madya',
    subtitle: 'Tingkat IV',
    minXp: 2200,
    accentHex: '#8E5F0F',
    softBgHex: '#FAF2E1',
    description: 'Teliti membedah naskah proklamasi serta dinamika diplomasi 1945–1949.',
  },
  {
    id: 'kurator',
    level: 5,
    title: 'Kurator Nasional',
    subtitle: 'Tingkat V',
    minXp: 3800,
    accentHex: '#B4232C',
    softBgHex: '#FBEAEC',
    description: 'Penguasaan tinggi atas seluruh bab sejarah kelas XI semester genap.',
  },
  {
    id: 'mahaguru',
    level: 6,
    title: 'Mahaguru Nusantara',
    subtitle: 'Tingkat VI',
    minXp: 6000,
    accentHex: '#9C6D14',
    softBgHex: '#FBF0D3',
    description: 'Gelar tertinggi bagi penjaga memori dan ketepatan sejarah Indonesia.',
  },
];

export function getRankForXp(xp: number): RankTier {
  let current = RANK_TIERS[0];
  for (const tier of RANK_TIERS) {
    if (xp >= tier.minXp) {
      current = tier;
    }
  }
  return current;
}

export function getNextRank(xp: number): RankTier | null {
  for (const tier of RANK_TIERS) {
    if (xp < tier.minXp) {
      return tier;
    }
  }
  return null;
}

export function computeGrade(accuracy: number): 'S' | 'A' | 'B' | 'C' | 'D' {
  if (accuracy >= 93) return 'S';
  if (accuracy >= 82) return 'A';
  if (accuracy >= 70) return 'B';
  if (accuracy >= 55) return 'C';
  return 'D';
}

export function getGradeLabel(grade: 'S' | 'A' | 'B' | 'C' | 'D'): string {
  switch (grade) {
    case 'S':
      return 'Istimewa';
    case 'A':
      return 'Sangat Baik';
    case 'B':
      return 'Baik';
    case 'C':
      return 'Cukup';
    default:
      return 'Perlu Latihan';
  }
}

export function calculateQuestionPoints(params: {
  difficulty: 'Mudah' | 'Sedang' | 'Sulit';
  timeRemaining: number;
  timeLimit: number;
  comboCount: number;
  usedHint: boolean;
}): { base: number; speedBonus: number; comboBonus: number; total: number } {
  const baseMap = {
    Mudah: 100,
    Sedang: 130,
    Sulit: 160,
  };
  const base = params.usedHint ? Math.round(baseMap[params.difficulty] * 0.75) : baseMap[params.difficulty];
  const speedRatio = Math.max(0, Math.min(1, params.timeRemaining / params.timeLimit));
  const speedBonus = Math.round(speedRatio * 60);
  const multiplierStep = Math.min(5, Math.max(0, params.comboCount - 1));
  const comboBonus = multiplierStep * 25;
  return {
    base,
    speedBonus,
    comboBonus,
    total: base + speedBonus + comboBonus,
  };
}

const STORAGE_PROFILE_KEY = 'nusakuis_profile_v1';
const STORAGE_BOARD_KEY = 'nusakuis_leaderboard_v1';
const STORAGE_MUTE_KEY = 'nusakuis_mute_v1';

export const DEFAULT_PROFILE: PlayerProfile = {
  name: '',
  className: 'XI Merdeka',
  totalXp: 0,
  gamesPlayed: 0,
  bestScore: 0,
  chapterBest: {
    pergerakan: 0,
    jepang: 0,
    proklamasi: 0,
    mempertahankan: 0,
  },
};

export function loadProfile(): PlayerProfile {
  try {
    const raw = window.localStorage.getItem(STORAGE_PROFILE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<PlayerProfile>;
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      chapterBest: {
        ...DEFAULT_PROFILE.chapterBest,
        ...(parsed.chapterBest ?? {}),
      },
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: PlayerProfile): void {
  try {
    window.localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage quota errors
  }
}

export function loadLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_BOARD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return (parsed as LeaderboardEntry[]).sort((a, b) => b.score - a.score || b.accuracy - a.accuracy);
  } catch {
    return [];
  }
}

export function saveLeaderboard(entries: LeaderboardEntry[]): void {
  try {
    const sorted = [...entries].sort((a, b) => b.score - a.score || b.accuracy - a.accuracy).slice(0, 60);
    window.localStorage.setItem(STORAGE_BOARD_KEY, JSON.stringify(sorted));
  } catch {
    // ignore storage quota errors
  }
}

export function loadMuted(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveMuted(muted: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_MUTE_KEY, muted ? '1' : '0');
  } catch {
    // ignore
  }
}

export function getModeLabel(mode: 'challenge' | 'chapter' | 'marathon', chapterId?: ChapterId): string {
  if (mode === 'challenge') return 'Tantangan 15';
  if (mode === 'marathon') return 'Maraton 32';
  switch (chapterId) {
    case 'pergerakan':
      return 'Bab 01 · Pergerakan';
    case 'jepang':
      return 'Bab 02 · Jepang';
    case 'proklamasi':
      return 'Bab 03 · Proklamasi';
    case 'mempertahankan':
      return 'Bab 04 · 1945–1949';
    default:
      return 'Latihan Bab';
  }
}
