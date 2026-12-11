import { useEffect, type MouseEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSlide } from "@/hooks/use-slide";
import { cn } from "@/lib/utils";

export interface Slide {
  id: string;
  /** Short name announced to screen readers. */
  label: string;
  /** Background and text colours for the slide. */
  className: string;
  content: ReactNode;
}

const navButton =
  "size-11 rounded-full border-current/30 bg-transparent text-current hover:bg-current/10 hover:text-current disabled:opacity-30";

export function Story({ slides }: { slides: Slide[] }) {
  const [index, goTo] = useSlide(slides.length);
  const slide = slides[index];
  const isFirst = index === 0;
  const isLast = index === slides.length - 1;

  const next = () => goTo(Math.min(index + 1, slides.length - 1));
  const previous = () => goTo(Math.max(index - 1, 0));

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") goTo(Math.min(index + 1, slides.length - 1));
      if (event.key === "ArrowLeft") goTo(Math.max(index - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, goTo, slides.length]);

  // Tap like a story: left third goes back, the rest goes forward.
  const onTap = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("button, a")) return;
    const { left, width } = event.currentTarget.getBoundingClientRect();
    if (event.clientX - left < width / 3) previous();
    else next();
  };

  return (
    <div
      className={cn(
        "flex min-h-dvh flex-col transition-colors duration-500 select-none",
        slide.className,
      )}
    >
      <div aria-hidden className="mx-auto flex w-full max-w-xl gap-1 px-4 pt-4">
        {slides.map((s, i) => (
          <div key={s.id} className="h-1 flex-1 overflow-hidden rounded-full bg-current/20">
            <div
              className={cn(
                "h-full bg-current transition-all duration-500",
                i <= index ? "w-full" : "w-0",
              )}
            />
          </div>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Slide {index + 1} of {slides.length}: {slide.label}
      </p>

      <main
        key={slide.id}
        onClick={onTap}
        className="mx-auto flex w-full max-w-xl flex-1 cursor-pointer flex-col items-center justify-center gap-6 px-6 py-10 text-center animate-in duration-700 fade-in slide-in-from-bottom-6"
      >
        {slide.content}
      </main>

      <nav
        aria-label="Recap navigation"
        className="mx-auto flex w-full max-w-xl items-center justify-between px-4 pb-6"
      >
        <Button
          variant="outline"
          size="icon"
          className={navButton}
          onClick={previous}
          disabled={isFirst}
          aria-label="Previous slide"
        >
          <ChevronLeft />
        </Button>
        <span aria-hidden className="text-sm tabular-nums opacity-70">
          {index + 1} / {slides.length}
        </span>
        {isLast ? (
          <Button
            variant="outline"
            className={cn(navButton, "w-auto px-4")}
            onClick={() => goTo(0)}
          >
            <RotateCcw /> Watch again
          </Button>
        ) : (
          <Button
            variant="outline"
            size="icon"
            className={navButton}
            onClick={next}
            aria-label="Next slide"
          >
            <ChevronRight />
          </Button>
        )}
      </nav>
    </div>
  );
}
