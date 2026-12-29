import { useEffect, useState } from "react";
import { Check, ChevronRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigate, useLocation } from "@/hooks/use-location";
import { units, type Unit } from "./exercises";
import { useProgress, type Progress } from "./progress";
import { Session, type Item } from "./session";

const FAILED = "fallos";

const toItems = (unit: Unit): Item[] =>
  unit.exercises.map((exercise) => ({ exercise, rule: unit.rule }));

export function PracticeApp() {
  const unitId = useLocation().searchParams.get("unit");
  const { progress, mark, reset } = useProgress();
  const unit = units.find((u) => u.id === unitId);
  const failed = units.flatMap(toItems).filter(({ exercise }) => progress[exercise.id] === "fail");

  return (
    <div className="min-h-dvh bg-stone-50 text-stone-900">
      <main className="mx-auto w-full max-w-md px-4 pt-4 pb-10">
        {unit || unitId === FAILED ? (
          <Session
            key={unitId}
            title={unit?.title ?? "Repasar fallos"}
            items={unit ? toItems(unit) : failed}
            progress={progress}
            onMark={mark}
            onReset={unit && (() => reset(unit.exercises))}
            onExit={() => navigate("", { replace: true })}
          />
        ) : (
          <Home progress={progress} failedCount={failed.length} />
        )}
      </main>
    </div>
  );
}

function Home({ progress, failedCount }: { progress: Progress; failedCount: number }) {
  const offlineReady = useOfflineReady();

  return (
    <>
      <header className="pt-4 pb-6">
        <h1 className="text-3xl font-black">中文练习</h1>
        <p className="text-stone-600">Del español al chino, con lo de clase.</p>
        {offlineReady && (
          <p className="mt-2 flex items-center gap-1 text-sm font-medium text-green-800">
            <Check aria-hidden className="size-4" /> Lista para usar sin conexión
          </p>
        )}
      </header>

      {failedCount > 0 && (
        <Button
          className="mb-6 h-12 w-full bg-red-700 text-base hover:bg-red-800"
          onClick={() => navigate(`?unit=${FAILED}`)}
        >
          <RotateCcw /> Repasar fallos ({failedCount})
        </Button>
      )}

      <UnitList title="Escucha" kind="listening" progress={progress} />
      <UnitList title="Gramática" kind="grammar" progress={progress} />
      <UnitList title="Palabras" kind="words" progress={progress} />
    </>
  );
}

function UnitList(props: { title: string; kind: Unit["kind"]; progress: Progress }) {
  return (
    <section className="mb-8">
      <h2 className="mb-2 text-lg font-bold">{props.title}</h2>
      <ul className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
        {units
          .filter((unit) => unit.kind === props.kind)
          .map((unit) => {
            const total = unit.exercises.length;
            const done = unit.exercises.filter((e) => props.progress[e.id] === "ok").length;
            return (
              <li key={unit.id}>
                <button
                  type="button"
                  className="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left active:bg-stone-100"
                  onClick={() => navigate(`?unit=${unit.id}`)}
                >
                  <span className="flex-1 font-medium">{unit.title}</span>
                  <span
                    className={
                      done === total
                        ? "text-sm font-semibold text-green-800 tabular-nums"
                        : "text-sm text-stone-500 tabular-nums"
                    }
                  >
                    {done}/{total}
                  </span>
                  <ChevronRight aria-hidden className="size-4 text-stone-400" />
                </button>
              </li>
            );
          })}
      </ul>
    </section>
  );
}

/** True once the service worker has everything stored, so the plane mode is safe. */
function useOfflineReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
    void navigator.serviceWorker.ready.then(() => setReady(true));
  }, []);
  return ready;
}
