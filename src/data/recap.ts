import { computeStats, parseNotes } from "@/lib/notes";
import notes from "./notes.txt?raw";

export const stats = computeStats(parseNotes(notes));

export interface Example {
  hanzi: string;
  pinyin: string;
  english: string;
}

/** Shown in the footer of the last slide. Leave null to hide it. */
export const credit: string | null = null;

export const topics = [
  { emoji: "🏠", name: "Home", words: ["客厅", "厨房", "卧室", "阳台", "花园"] },
  { emoji: "🍖", name: "Food", words: ["牛肉", "海鲜", "三文鱼", "蔬菜", "羊肉"] },
  { emoji: "🏥", name: "Health", words: ["医院", "医生", "护士", "生病", "药店"] },
  { emoji: "📍", name: "Places with 场", words: ["飞机场", "运动场", "市场", "商场", "操场"] },
  { emoji: "🚕", name: "Getting around", words: ["出租车", "地铁", "火车", "高铁", "自行车"] },
] as const;

export const months = [
  {
    month: "Aug – Sep",
    theme: "Going out, and a trip to the doctor",
    words: ["外边", "散步", "医院", "多少钱"],
  },
  {
    month: "October",
    theme: "My home, colours and sending things",
    words: ["客厅", "红色", "送", "迟到"],
  },
  {
    month: "November",
    theme: "Moving house and helping others",
    words: ["搬家", "帮助", "已经", "比起"],
  },
  {
    month: "December",
    theme: "Food, health and getting around the city",
    words: ["蔬菜", "健康", "出租车", "坐地铁"],
  },
] as const;

export const grammar: { pattern: string; example: Example }[] = [
  {
    pattern: "已经 … 了 / 还没",
    example: {
      hanzi: "我已经吃了早饭。",
      pinyin: "Wǒ yǐ jīng chī le zǎo fàn.",
      english: "I've already had breakfast.",
    },
  },
  {
    pattern: "比起 A，更 …",
    example: {
      hanzi: "比起足球，我更喜欢篮球。",
      pinyin: "Bǐ qǐ zú qiú, wǒ gèng xǐ huān lán qiú.",
      english: "Compared with football, I prefer basketball.",
    },
  },
  {
    pattern: "是 … 的",
    example: {
      hanzi: "衣服是在马德里买的。",
      pinyin: "Yī fu shì zài Mǎ dé lǐ mǎi de.",
      english: "The clothes were bought in Madrid.",
    },
  },
  {
    pattern: "给 + someone + verb",
    example: {
      hanzi: "我给朋友打电话。",
      pinyin: "Wǒ gěi péng you dǎ diàn huà.",
      english: "I call my friend.",
    },
  },
  {
    pattern: "多 / 少 + verb",
    example: {
      hanzi: "多吃蔬菜，少吃肉。",
      pinyin: "Duō chī shū cài, shǎo chī ròu.",
      english: "Eat more vegetables, less meat.",
    },
  },
];

/** The question 老师 asked in every class, and the answer I always gave. */
export const listeningDialogue: (Example & { speaker: "老师" | "我" })[] = [
  {
    speaker: "老师",
    hanzi: "你明白了吗？",
    pinyin: "Nǐ míng bai le ma?",
    english: "Did you understand?",
  },
  {
    speaker: "我",
    hanzi: "我明白一些。",
    pinyin: "Wǒ míng bai yī xiē.",
    english: "I understood some of it.",
  },
];

export const listeningPromise: Example = {
  hanzi: "听力还是很难，但是我会多听多说。",
  pinyin: "Tīng lì hái shì hěn nán, dàn shì wǒ huì duō tīng duō shuō.",
  english: "Listening is still hard, but I'll listen more and speak more.",
};
