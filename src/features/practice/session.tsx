import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import { flushSync } from "react-dom";
import { ArrowLeft, Turtle, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { checkAnswer, type MarkedChar, type Result } from "./check-answer";
import type { Exercise } from "./exercises";
import type { Mark, Progress } from "./progress";
import { speak, stopSpeaking, type VoiceStatus } from "./speak";

export interface Item {
  exercise: Exercise;
  rule: string;
}

interface SessionProps {
  title: string;
  items: Item[];
  progress: Progress;
  onMark: (exercise: Exercise, mark: Mark) => void;
  /** Forgets the progress of these exercises. Only for whole units. */
  onReset?: () => void;
  onExit: () => void;
}

/** What is left to get right: not tried yet first, then the mistakes. */
function pending(items: Item[], progress: Progress) {
  const withMark = (mark?: Mark) => items.filter((i) => progress[i.exercise.id] === mark);
  return [...withMark(undefined), ...withMark("fail")];
}

const mainButton = "h-12 w-full bg-red-700 text-base hover:bg-red-800";
const secondaryButton = "h-12 w-full text-base";

export function Session({ title, items, progress, onMark, onReset, onExit }: SessionProps) {
  // Fixed when the round starts, so that marking an exercise does not move the rest.
  const [queue, setQueue] = useState(() => pending(items, progress));
  const [index, setIndex] = useState(0);
  const [right, setRight] = useState(0);
  const [text, setText] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [voice, setVoice] = useState<VoiceStatus>("ok");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => stopSpeaking, []);

  const item = queue.at(index);

  const start = (next: Item[]) => {
    setQueue(next);
    setIndex(0);
    setRight(0);
  };

  const submit = (event: SyntheticEvent) => {
    event.preventDefault();
    if (!item || result) return;
    const checked = checkAnswer(text, item.exercise);
    setResult(checked);
    onMark(item.exercise, checked.correct ? "ok" : "fail");
    if (checked.correct) setRight(right + 1);
    // Closes the phone keyboard, which would cover the solution.
    input.current?.blur();
  };

  const next = () => {
    // Phones only open the keyboard if the focus happens inside the tap itself.
    flushSync(() => {
      setIndex(index + 1);
      setText("");
      setResult(null);
    });
    input.current?.focus();
    const upcoming = queue.at(index + 1)?.exercise;
    if (upcoming?.dictation) setVoice(speak(upcoming.answer));
    else stopSpeaking();
  };

  const acceptMine = () => {
    if (!item) return;
    onMark(item.exercise, "ok");
    setRight(right + 1);
    next();
  };

  if (!item) {
    const left = pending(items, progress);
    return (
      <div className="flex flex-col gap-3 pt-16 text-center">
        <p className="text-5xl font-black">{left.length === 0 ? "很好！" : "加油！"}</p>
        <h1 className="text-lg font-semibold">{title}</h1>
        <p className="mb-6 text-stone-600">
          {queue.length > 0 ? `${right} de ${queue.length} bien` : "No queda nada pendiente."}
        </p>
        {left.length > 0 && (
          <Button className={mainButton} onClick={() => start(left)}>
            Repetir los fallos ({left.length})
          </Button>
        )}
        {onReset && (
          <Button
            variant="outline"
            className={secondaryButton}
            onClick={() => {
              onReset();
              start(items);
            }}
          >
            Repetir desde cero
          </Button>
        )}
        <Button variant="outline" className={secondaryButton} onClick={onExit}>
          Volver al inicio
        </Button>
      </div>
    );
  }

  const { exercise, rule } = item;
  const skipped = result !== null && result.typed.length === 0;

  return (
    <>
      <header className="flex items-center gap-2">
        <Button variant="ghost" className="-ml-2 size-11" aria-label="Volver" onClick={onExit}>
          <ArrowLeft className="size-5" />
        </Button>
        <h1 className="flex-1 truncate font-semibold">{title}</h1>
        <span className="text-sm text-stone-500 tabular-nums">
          {index + 1} / {queue.length}
        </span>
      </header>

      <details className="mt-1 text-sm text-stone-600">
        <summary className="cursor-pointer py-2 font-medium">Ver la regla</summary>
        <p className="pb-2">{rule}</p>
      </details>

      {exercise.dictation ? (
        <div className="my-4">
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="h-16 bg-white text-base"
              onClick={() => setVoice(speak(exercise.answer))}
            >
              <Volume2 className="size-5" /> Escuchar
            </Button>
            <Button
              variant="outline"
              className="h-16 bg-white text-base"
              onClick={() => setVoice(speak(exercise.answer, { slow: true }))}
            >
              <Turtle className="size-5" /> Despacio
            </Button>
          </div>
          {voice !== "ok" && (
            <p role="alert" className="mt-3 rounded-xl bg-amber-100 p-3 text-sm">
              {voice === "missing"
                ? "Este móvil no tiene una voz en chino. Instálala en los ajustes, en la parte de texto a voz."
                : "La voz en chino de este móvil necesita conexión. Descárgala en los ajustes, en la parte de texto a voz, para usarla en el avión."}
            </p>
          )}
        </div>
      ) : (
        <p className="mt-4 mb-4 text-2xl font-bold text-balance">{exercise.prompt}</p>
      )}

      <form onSubmit={submit} className="flex flex-col gap-3">
        <input
          ref={input}
          aria-label="Tu respuesta en chino"
          lang="zh-CN"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="done"
          placeholder="用中文写…"
          readOnly={result !== null}
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="h-14 w-full rounded-xl border border-stone-300 bg-white px-4 text-xl outline-none placeholder:text-stone-400 read-only:bg-stone-100 focus:border-red-700"
        />
        {!result && (
          <Button type="submit" className={mainButton}>
            {text.trim() ? "Comprobar" : "No lo sé"}
          </Button>
        )}
      </form>

      <div role="status">
        {result && (
          <div
            className={cn(
              "mt-1 mb-4 rounded-xl p-4",
              result.correct ? "bg-green-100" : "bg-amber-100",
            )}
          >
            <p className="mb-2 font-bold">
              {result.correct ? "¡Bien!" : skipped ? "Solución" : "Casi"}
            </p>
            {!result.correct && !skipped && (
              <MarkedText label="Tú" chars={result.typed} mark="wrong" />
            )}
            <MarkedText
              label={result.correct || skipped ? undefined : "Solución"}
              chars={skipped ? result.expected.map((c) => ({ ...c, ok: true })) : result.expected}
              mark="missing"
            />
            <p className="mt-1 text-stone-700">{exercise.pinyin}</p>
            {exercise.dictation && <p className="mt-1 text-stone-700">{exercise.prompt}</p>}
          </div>
        )}
      </div>

      {result && (
        <div className="flex flex-col gap-3">
          <Button className={mainButton} onClick={next}>
            Siguiente
          </Button>
          {!result.correct && !skipped && (
            <Button variant="outline" className={secondaryButton} onClick={acceptMine}>
              La mía también vale
            </Button>
          )}
        </div>
      )}
    </>
  );
}

function MarkedText(props: { label?: string; chars: MarkedChar[]; mark: "wrong" | "missing" }) {
  return (
    <div className="mb-2">
      {props.label && <p className="text-sm text-stone-600">{props.label}</p>}
      <p lang="zh-CN" className="text-2xl">
        {props.chars.map(({ char, ok }, i) =>
          ok ? (
            <span key={i}>{char}</span>
          ) : (
            <span
              key={i}
              data-mark={props.mark}
              className={cn(
                "font-bold",
                props.mark === "wrong"
                  ? "text-red-700 line-through"
                  : "text-green-800 underline underline-offset-4",
              )}
            >
              {char}
            </span>
          ),
        )}
      </p>
    </div>
  );
}
