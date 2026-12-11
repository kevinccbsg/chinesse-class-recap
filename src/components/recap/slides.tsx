import { Kicker, Stat, Title } from "@/components/recap/parts";
import { formatDate } from "@/lib/format";
import type { Slide } from "@/components/recap/story";
import {
  credit,
  grammar,
  listening,
  months,
  radicals,
  stats,
  topics,
  wordOfTheYearJoke,
} from "@/data/recap";

const top = stats.topWords[0];

export const slides: Slide[] = [
  {
    id: "intro",
    label: "My year in Chinese",
    className: "bg-red-700 text-amber-50",
    content: (
      <>
        <p className="text-7xl" aria-hidden>
          🧧
        </p>
        <Title>我的中文年 2026</Title>
        <p className="text-xl font-semibold">My year in Chinese</p>
        <p className="max-w-sm opacity-80">A small recap for 老师, on the road to HSK 2.</p>
        <p className="text-sm opacity-60">Tap or use the arrows to continue →</p>
      </>
    ),
  },
  {
    id: "start",
    label: "Where it started",
    className: "bg-amber-400 text-stone-900",
    content: (
      <>
        <Kicker>It all started on</Kicker>
        <Title>{formatDate(stats.firstClassDate)}</Title>
        <p className="text-lg">The very first word in my notes:</p>
        <p className="text-8xl font-black">{stats.firstWord.hanzi}</p>
        <p className="text-xl">
          {stats.firstWord.pinyin} · {stats.firstWord.meaning}
        </p>
        <p className="max-w-sm opacity-80">
          We started outside. {stats.classCount} classes later, Chinese is getting in.
        </p>
      </>
    ),
  },
  {
    id: "numbers",
    label: "The numbers",
    className: "bg-stone-950 text-amber-300",
    content: (
      <>
        <Title>The numbers</Title>
        <div className="flex flex-col gap-6">
          <Stat value={stats.classCount} label="classes" />
          <Stat value={stats.uniqueWordCount} label="words written down" />
          <Stat value={stats.sentenceCount} label="example sentences" />
        </div>
        <p className="text-sm opacity-70">
          From {formatDate(stats.firstClassDate)} to {formatDate(stats.lastClassDate)}
        </p>
      </>
    ),
  },
  {
    id: "word-of-the-year",
    label: "Word of the year",
    className: "bg-rose-600 text-white",
    content: (
      <>
        <Kicker>🏆 Word of the year</Kicker>
        <Title>
          <span className="block text-8xl sm:text-9xl">{top.word.hanzi}</span>
        </Title>
        <p className="text-2xl font-semibold">
          {top.word.pinyin} · {top.word.meaning}
        </p>
        <p className="text-lg">Written down in {top.classes} different classes.</p>
        {top.word.hanzi === "邻居" && <p className="max-w-sm opacity-85">{wordOfTheYearJoke}</p>}
      </>
    ),
  },
  {
    id: "topics",
    label: "Top 5 topics",
    className: "bg-teal-700 text-teal-50",
    content: (
      <>
        <Title>My top 5 topics</Title>
        <ol className="flex w-full flex-col gap-3 text-left">
          {topics.map((topic, i) => (
            <li key={topic.name} className="flex items-center gap-4 rounded-2xl bg-black/15 p-3">
              <span className="w-6 text-2xl font-black opacity-70">{i + 1}</span>
              <span className="text-3xl" aria-hidden>
                {topic.emoji}
              </span>
              <span className="flex flex-col">
                <span className="text-lg font-bold">{topic.name}</span>
                <span className="text-sm opacity-80">{topic.words.join(" · ")}</span>
              </span>
            </li>
          ))}
        </ol>
      </>
    ),
  },
  {
    id: "months",
    label: "Month by month",
    className: "bg-orange-100 text-stone-900",
    content: (
      <>
        <Title>Month by month</Title>
        <ol className="flex w-full flex-col gap-5 border-l-2 border-current/30 pl-6 text-left">
          {months.map((m) => (
            <li key={m.month} className="relative">
              <span className="absolute top-1.5 -left-[31px] size-3 rounded-full bg-red-600" />
              <p className="text-xs font-bold tracking-widest text-red-700 uppercase">{m.month}</p>
              <p className="text-lg font-semibold">{m.theme}</p>
              <p className="opacity-75">{m.words.join(" · ")}</p>
            </li>
          ))}
        </ol>
      </>
    ),
  },
  {
    id: "grammar",
    label: "Grammar unlocked",
    className: "bg-indigo-950 text-indigo-50",
    content: (
      <>
        <Kicker>🔓 Achievements</Kicker>
        <Title>Grammar unlocked</Title>
        <ul className="flex w-full flex-col gap-3 text-left">
          {grammar.map((g) => (
            <li key={g.pattern} className="rounded-2xl bg-white/10 p-3">
              <p className="font-bold text-amber-300">{g.pattern}</p>
              <p className="text-lg">{g.example.hanzi}</p>
              <p className="text-sm opacity-70">{g.example.english}</p>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "radicals",
    label: "Teacher's favourite trick",
    className: "bg-amber-50 text-stone-900",
    content: (
      <>
        <Kicker>老师's favourite trick</Kicker>
        <Title>Look inside the characters</Title>
        <ul className="grid w-full grid-cols-2 gap-3">
          {radicals.map((r) => (
            <li
              key={r.part}
              className="flex flex-col items-center gap-1 rounded-2xl border-2 border-red-700/20 p-4"
            >
              <span
                className={`font-black whitespace-nowrap text-red-700 ${r.part.length > 1 ? "text-4xl" : "text-5xl"}`}
              >
                {r.part}
              </span>
              <span className="text-sm opacity-75">{r.hint}</span>
              <span className="text-lg font-semibold">{r.words.join(" · ")}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "hsk2",
    label: "Next stop: HSK 2",
    className: "bg-emerald-800 text-emerald-50",
    content: (
      <>
        <p className="text-7xl" aria-hidden>
          🚄
        </p>
        <Kicker>Next stop</Kicker>
        <Title>HSK 2</Title>
        <ol className="flex w-full items-start justify-between gap-2 text-sm">
          {[
            { label: "First class", detail: formatDate(stats.firstClassDate), done: true },
            { label: `${stats.classCount} classes`, detail: "You are here", done: true },
            { label: "HSK 2", detail: "2027", done: false },
          ].map((stop) => (
            <li key={stop.label} className="flex flex-1 flex-col items-center gap-2">
              <span
                className={
                  stop.done
                    ? "size-5 rounded-full bg-amber-300"
                    : "size-5 rounded-full border-2 border-amber-300"
                }
              />
              <span className="font-bold">{stop.label}</span>
              <span className="opacity-75">{stop.detail}</span>
            </li>
          ))}
        </ol>
        <p className="max-w-sm opacity-85">
          {stats.uniqueWordCount} words in my notes. Remembering all of them is the next level.
        </p>
      </>
    ),
  },
  {
    id: "listening",
    label: "My biggest rival: listening",
    className: "bg-stone-900 text-stone-50",
    content: (
      <>
        <p className="text-7xl" aria-hidden>
          🎧
        </p>
        <Kicker>My biggest rival of 2026</Kicker>
        <Title>Listening</Title>
        <ul className="flex flex-col gap-4">
          {listening.map((line) => (
            <li key={line.hanzi}>
              <p className="text-xl font-bold text-balance">{line.hanzi}</p>
              <p className="text-sm opacity-70">{line.pinyin}</p>
              <p className="text-sm opacity-90">{line.english}</p>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "thanks",
    label: "Thank you",
    className: "bg-red-700 text-amber-50",
    content: (
      <>
        <Title>
          <span className="block text-6xl sm:text-7xl">谢谢老师！</span>
        </Title>
        <p className="text-3xl font-bold">新年快乐！明年见！</p>
        <p className="opacity-80">Xiè xie lǎo shī! Xīn nián kuài lè! Míng nián jiàn!</p>
        <p className="text-lg">Thank you, teacher! Happy New Year, see you next year!</p>
        <p className="max-w-sm text-sm opacity-80">
          🐐 2027 is the Year of the Goat, 羊. Yes, like the 羊肉 from our December class.
        </p>
        {credit && <p className="pt-6 text-xs opacity-60">{credit}</p>}
      </>
    ),
  },
];
