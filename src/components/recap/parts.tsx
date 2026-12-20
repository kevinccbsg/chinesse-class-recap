import type { ReactNode } from "react";
import { AnimatedNumber } from "@/components/recap/animated-number";

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="text-sm font-semibold tracking-[0.2em] uppercase opacity-80">{children}</p>;
}

export function Title({ children }: { children: ReactNode }) {
  return <h1 className="text-4xl leading-tight font-black text-balance sm:text-5xl">{children}</h1>;
}

export function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div role="group" aria-label={`${value} ${label}`} className="flex flex-col items-center">
      <span className="text-7xl font-black sm:text-8xl">
        <AnimatedNumber value={value} />
      </span>
      <span aria-hidden className="text-lg font-semibold opacity-80">
        {label}
      </span>
    </div>
  );
}
