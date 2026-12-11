export interface Word {
  hanzi: string;
  pinyin: string;
  meaning: string;
}

export interface ClassDay {
  /** ISO date, e.g. 2026-08-31 */
  date: string;
  words: Word[];
  sentences: string[];
}

export interface WordFrequency {
  word: Word;
  /** Number of different classes the word was written down in. */
  classes: number;
}

export interface NotesStats {
  classes: ClassDay[];
  classCount: number;
  uniqueWordCount: number;
  sentenceCount: number;
  firstWord: Word;
  firstClassDate: string;
  lastClassDate: string;
  topWords: WordFrequency[];
}

const HAN = "\\u4e00-\\u9fff";
const TONED = "āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ";
const PINYIN_CHAR = `a-zA-Zü${TONED}`;

// 2026年8月31日, or 11月10日 (year inherited from the previous heading)
const DATE_RE = /^\s*(?:(\d{4})年)?(\d{1,2})月(\d{1,2})日\s*$/;
// 外边/wài bian/outside
const SLASH_WORD_RE = new RegExp(`^\\s*([${HAN}]{1,6})\\s*/\\s*([^/]*?)\\s*/(.*)$`);
// 欧元ōu yuán Euro  (no slashes, pinyin must carry at least one tone mark)
const INLINE_WORD_RE = new RegExp(
  `^\\s*([${HAN}]{1,6})\\s*([${PINYIN_CHAR}]+(?: [${PINYIN_CHAR}]+)*)(.*)$`,
);
const TONE_RE = new RegExp(`[${TONED}]`);
const HAN_ONLY_RE = new RegExp(`[^${HAN}]`, "g");
const SENTENCE_END_RE = /[。？！]/;

function pad(n: string): string {
  return n.padStart(2, "0");
}

function cleanMeaning(raw: string): string {
  return raw
    .replace(/\b(adj|adv|n|v|prep)\s?\./gi, "")
    .replace(/\s+/g, " ")
    .replace(/^[\s/]+|[\s/]+$/g, "")
    .trim();
}

function parseWord(line: string): Word | null {
  const slash = SLASH_WORD_RE.exec(line);
  if (slash) {
    return { hanzi: slash[1], pinyin: slash[2].trim(), meaning: cleanMeaning(slash[3]) };
  }
  const inline = INLINE_WORD_RE.exec(line);
  if (inline && TONE_RE.test(inline[2])) {
    return { hanzi: inline[1], pinyin: inline[2].trim(), meaning: cleanMeaning(inline[3]) };
  }
  return null;
}

function parseSentence(line: string): string | null {
  const match = SENTENCE_END_RE.exec(line);
  if (!match) return null;
  // Keep the Chinese part only (pinyin and translations follow the first 。？！).
  const chinese = line.slice(0, match.index + 1).trim();
  const hanCount = chinese.replace(HAN_ONLY_RE, "").length;
  return hanCount >= 4 ? chinese.replace(/\s+/g, "") : null;
}

export function parseNotes(raw: string): ClassDay[] {
  const classes: ClassDay[] = [];
  let year = "";
  let current: ClassDay | null = null;

  for (const line of raw.split(/\r?\n/)) {
    const date = DATE_RE.exec(line);
    if (date) {
      year = date[1] ?? year;
      current = { date: `${year}-${pad(date[2])}-${pad(date[3])}`, words: [], sentences: [] };
      classes.push(current);
      continue;
    }
    if (!current) continue;

    const word = parseWord(line);
    if (word) {
      if (!current.words.some((w) => w.hanzi === word.hanzi)) current.words.push(word);
      continue;
    }
    const sentence = parseSentence(line);
    if (sentence && !current.sentences.includes(sentence)) current.sentences.push(sentence);
  }
  return classes;
}

export function computeStats(classes: ClassDay[]): NotesStats {
  const counts = new Map<string, WordFrequency>();
  const sentences = new Set<string>();

  for (const day of classes) {
    for (const word of day.words) {
      const entry = counts.get(word.hanzi);
      if (entry) entry.classes += 1;
      else counts.set(word.hanzi, { word, classes: 1 });
    }
    for (const sentence of day.sentences) sentences.add(sentence);
  }

  // Stable sort keeps first-seen order for ties.
  const topWords = [...counts.values()].sort((a, b) => b.classes - a.classes);

  return {
    classes,
    classCount: classes.length,
    uniqueWordCount: counts.size,
    sentenceCount: sentences.size,
    firstWord: classes[0].words[0],
    firstClassDate: classes[0].date,
    lastClassDate: classes[classes.length - 1].date,
    topWords,
  };
}
