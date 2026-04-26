export interface Character {
  id: string;
  char: string;
  pronunciation: string;
  meaning?: string;
  strokes?: number;
  tips?: string;
}

export interface Language {
  id: string;
  name: string;
  nativeName: string;
  description: string;
  characters: Character[];
  color: string;
}

export const LANGUAGES: Language[] = [
  {
    characters: [
      { char: "가", id: "k1", meaning: "to go", pronunciation: "ga" },
      { char: "나", id: "k2", meaning: "I/me", pronunciation: "na" },
      { char: "다", id: "k3", meaning: "all", pronunciation: "da" },
      { char: "라", id: "k4", meaning: "sun", pronunciation: "ra" },
      { char: "마", id: "k5", meaning: "hemp", pronunciation: "ma" },
    ],
    color: "from-blue-500 to-indigo-600",
    description: "Learn the phonetic symbols of the Korean alphabet.",
    id: "korean",
    name: "Korean",
    nativeName: "한글",
  },
  {
    characters: [
      { char: "あ", id: "j1", pronunciation: "a" },
      { char: "い", id: "j2", pronunciation: "i" },
      { char: "う", id: "j3", pronunciation: "u" },
      { char: "え", id: "j4", pronunciation: "e" },
      { char: "お", id: "j5", pronunciation: "o" },
    ],
    color: "from-red-500 to-rose-600",
    description: "Master the curves of Hiragana characters.",
    id: "japanese",
    name: "Japanese",
    nativeName: "日本語",
  },
  {
    characters: [
      { char: "一", id: "c1", meaning: "one", pronunciation: "yī" },
      { char: "二", id: "c2", meaning: "two", pronunciation: "èr" },
      { char: "三", id: "c3", meaning: "three", pronunciation: "sān" },
      { char: "人", id: "c4", meaning: "person", pronunciation: "rén" },
      { char: "口", id: "c5", meaning: "mouth", pronunciation: "kǒu" },
    ],
    color: "from-amber-500 to-orange-600",
    description: "Practice fundamental Hanzi strokes.",
    id: "chinese",
    name: "Chinese",
    nativeName: "中文",
  },
  {
    characters: [
      { char: "ꦲ", id: "v1", pronunciation: "ha" },
      { char: "ꦤ", id: "v2", pronunciation: "na" },
      { char: "ꦕ", id: "v3", pronunciation: "ca" },
      { char: "ꦫ", id: "v4", pronunciation: "ra" },
      { char: "ꦏ", id: "v5", pronunciation: "ka" },
    ],
    color: "from-emerald-500 to-teal-600",
    description: "Explore the elegant curves of Aksara Jawa.",
    id: "javanese",
    name: "Javanese",
    nativeName: "ꦲꦏꦱꦫꦗꦮ",
  },
];
