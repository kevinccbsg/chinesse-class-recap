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

export const wordOfTheYearJoke = "I now know more about my neighbours in Chinese than in Spanish.";

export const topics = [
  { emoji: "🏠", name: "Home", words: ["客厅", "厨房", "卧室", "阳台", "花园"] },
  { emoji: "🍖", name: "Food", words: ["牛肉", "海鲜", "三文鱼", "蔬菜", "羊肉"] },
  { emoji: "🏥", name: "Health", words: ["医院", "医生", "护士", "生病", "药店"] },
  { emoji: "📍", name: "Places with 场", words: ["飞机场", "运动场", "市场", "商场", "操场"] },
  { emoji: "🎨", name: "Colours", words: ["红", "绿", "蓝", "黄", "黑"] },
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
    theme: "Supermarket, food and staying healthy",
    words: ["超市", "蔬菜", "健康", "游泳池"],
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

export const radicals = [
  { part: "土", hint: "earth, the ground of every 场", words: ["飞机场", "运动场", "市场"] },
  { part: "木", hint: "one tree is wood, three make a forest", words: ["木", "林", "森林"] },
  { part: "云", hint: "the cloud hiding in", words: ["运动", "会"] },
  { part: "力 + 口", hint: "strength plus mouth makes", words: ["加"] },
] as const;

export const listening: Example[] = [
  { hanzi: "老师说了很多……", pinyin: "Lǎo shī shuō le hěn duō…", english: "Teacher said a lot…" },
  {
    hanzi: "我听到了……一点儿。",
    pinyin: "Wǒ tīng dào le… yī diǎnr.",
    english: "I caught… a little bit.",
  },
  {
    hanzi: "听力还是很难，但是我会多听多说。",
    pinyin: "Tīng lì hái shì hěn nán, dàn shì wǒ huì duō tīng duō shuō.",
    english: "Listening is still hard, but I'll listen more and speak more.",
  },
  { hanzi: "慢慢来！加油！", pinyin: "Màn màn lái! Jiā yóu!", english: "One step at a time!" },
];
