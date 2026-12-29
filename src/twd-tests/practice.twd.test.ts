import { expect, screenDom, twd, userEvent } from "twd-js";
import { afterEach, beforeEach, describe, it } from "twd-js/runner";
import { units } from "@/features/practice/exercises";
import { STORAGE_KEY } from "@/features/practice/progress";

const answerField = () => screenDom.findByRole("textbox", { name: "Tu respuesta en chino" });

describe("Practice app", () => {
  // The tests share the browser with whoever is developing: give their progress back.
  let savedProgress: string | null = null;

  beforeEach(() => {
    twd.clearRequestMockRules();
    twd.clearComponentMocks();
    savedProgress = localStorage.getItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_KEY);
  });

  afterEach(() => {
    if (savedProgress === null) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, savedProgress);
  });

  it("should accept a right answer, mark the wrong characters of another and resume later", async () => {
    const user = userEvent.setup();
    await twd.visit("/app/");
    await user.click(await screenDom.findByRole("button", { name: /^El orden al revés/ }));
    await twd.url().should("contain.url", "unit=orden");

    // Punctuation is optional.
    twd.should(await screenDom.findByText("Trabajo en casa."), "be.visible");
    await user.type(await answerField(), "我在家工作");
    await user.click(await screenDom.findByRole("button", { name: "Comprobar" }));
    twd.should(await screenDom.findByText("¡Bien!"), "be.visible");
    twd.should(await screenDom.findByText("Wǒ zài jiā gōngzuò."), "be.visible");
    await user.click(await screenDom.findByRole("button", { name: "Siguiente" }));

    // Place after the verb, as in Spanish, and the wrong 她.
    twd.should(await screenDom.findByText("Ella trabaja en el hospital."), "be.visible");
    expect((await answerField()) as HTMLInputElement).to.have.property("value", "");
    await user.type(await answerField(), "他在医院工作");
    await user.click(await screenDom.findByRole("button", { name: "Comprobar" }));
    twd.should(await screenDom.findByText("Casi"), "be.visible");
    const wrong = Array.from(document.querySelectorAll("[data-mark='wrong']"));
    expect(wrong.map((char) => char.textContent)).to.deep.equal(["他"]);
    const missing = Array.from(document.querySelectorAll("[data-mark='missing']"));
    expect(missing.map((char) => char.textContent)).to.deep.equal(["她"]);

    await user.click(await screenDom.findByRole("button", { name: "Volver" }));
    const unit = await screenDom.findByRole("button", { name: /^El orden al revés/ });
    twd.should(unit, "contain.text", "1/10");

    // Coming back starts with what has not been tried yet.
    await twd.visit("/app/?unit=orden");
    const next = await screenDom.findByText("Él juega al baloncesto en la cancha de baloncesto.");
    twd.should(next, "be.visible");
  });

  it("should give the solution when I do not know it and let me review my mistakes", async () => {
    const user = userEvent.setup();
    await twd.visit("/app/?unit=v-salud");
    await user.click(await screenDom.findByRole("button", { name: "No lo sé" }));
    twd.should(await screenDom.findByText("Solución"), "be.visible");
    twd.should(await screenDom.findByText("yīyuàn"), "be.visible");
    await user.click(await screenDom.findByRole("button", { name: "Volver" }));

    await user.click(await screenDom.findByRole("button", { name: "Repasar fallos (1)" }));
    twd.should(await screenDom.findByText("hospital"), "be.visible");
    await user.type(await answerField(), "医院{Enter}");
    twd.should(await screenDom.findByText("¡Bien!"), "be.visible");
    await user.click(await screenDom.findByRole("button", { name: "Siguiente" }));
    twd.should(await screenDom.findByText("1 de 1 bien"), "be.visible");

    await user.click(await screenDom.findByRole("button", { name: "Volver al inicio" }));
    await screenDom.findByRole("button", { name: /^Salud y personas/ });
    expect(screenDom.queryByRole("button", { name: /^Repasar fallos/ })).to.equal(null);
  });

  it("should count my own version as right and repeat a finished unit from scratch", async () => {
    const user = userEvent.setup();
    const unit = units.find((u) => u.id === "shi-de")!;
    const [first, ...rest] = unit.exercises;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(Object.fromEntries(rest.map((e) => [e.answer, "ok"]))),
    );

    await twd.visit("/app/?unit=shi-de");
    await user.type(await answerField(), "这个衣服是在马德里买的");
    await user.click(await screenDom.findByRole("button", { name: "Comprobar" }));
    await user.click(await screenDom.findByRole("button", { name: "La mía también vale" }));
    twd.should(await screenDom.findByText("1 de 1 bien"), "be.visible");

    await user.click(await screenDom.findByRole("button", { name: "Repetir desde cero" }));
    twd.should(await screenDom.findByText(first.prompt), "be.visible");
    twd.should(await screenDom.findByText(`1 / ${unit.exercises.length}`), "be.visible");
  });

  it("should dictate a sentence, slower if asked, and check what I heard", async () => {
    const user = userEvent.setup();
    const spoken: { text: string; lang: string; rate: number }[] = [];
    let voices: { lang: string }[] = [];
    const synth = window.speechSynthesis;
    // Own properties hide the browser's methods until they are deleted.
    Object.assign(synth, {
      getVoices: () => voices,
      speak: ({ text, lang, rate }: SpeechSynthesisUtterance) => spoken.push({ text, lang, rate }),
    });

    try {
      await twd.visit("/app/");
      await user.click(await screenDom.findByRole("button", { name: /^Dictado: frases cortas/ }));
      await user.click(await screenDom.findByRole("button", { name: "Escuchar" }));
      await user.click(await screenDom.findByRole("button", { name: "Despacio" }));
      expect(spoken.map((s) => s.text)).to.deep.equal(["我在家工作。", "我在家工作。"]);
      expect(spoken[0].lang).to.equal("zh-CN");
      expect(spoken[1].rate).to.be.lessThan(spoken[0].rate);
      // The meaning would give the sentence away.
      expect(screenDom.queryByText("Trabajo en casa.")).to.equal(null);

      await user.type(await answerField(), "我在家工作");
      await user.click(await screenDom.findByRole("button", { name: "Comprobar" }));
      twd.should(await screenDom.findByText("¡Bien!"), "be.visible");
      twd.should(await screenDom.findByText("Trabajo en casa."), "be.visible");

      // The next one plays by itself, and 他 / 她 sound the same.
      await user.click(await screenDom.findByRole("button", { name: "Siguiente" }));
      expect(spoken.at(-1)!.text).to.equal("她在医院工作。");
      await user.type(await answerField(), "他在医院工作");
      await user.click(await screenDom.findByRole("button", { name: "Comprobar" }));
      twd.should(await screenDom.findByText("¡Bien!"), "be.visible");

      // Dictation has its own progress, apart from the translation of the same sentence.
      await user.click(await screenDom.findByRole("button", { name: "Volver" }));
      const translation = await screenDom.findByRole("button", { name: /^El orden al revés/ });
      twd.should(translation, "contain.text", "0/10");

      voices = [{ lang: "en-US" }];
      await user.click(await screenDom.findByRole("button", { name: /^Dictado: frases cortas/ }));
      await user.click(await screenDom.findByRole("button", { name: "Escuchar" }));
      twd.should(await screenDom.findByText(/no tiene una voz en chino/), "be.visible");
    } finally {
      Reflect.deleteProperty(synth, "getVoices");
      Reflect.deleteProperty(synth, "speak");
    }
  });
});
