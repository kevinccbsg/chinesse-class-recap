import { expect, screenDom, twd, userEvent } from "twd-js";
import { beforeEach, describe, it } from "twd-js/runner";

const slideHeadings = [
  "我们的中文课 2026",
  "31 August 2026",
  "The numbers",
  "邻居",
  "Our top 5 topics",
  "Month by month",
  "Grammar unlocked",
  "HSK 2",
  "Listening",
  "谢谢老师！",
];

describe("Recap story", () => {
  beforeEach(() => {
    twd.clearRequestMockRules();
    twd.clearComponentMocks();
  });

  it("should walk through every slide from the intro to the thank-you screen", async () => {
    const user = userEvent.setup();
    await twd.visit("/");

    const intro = await screenDom.findByRole("heading", { level: 1, name: slideHeadings[0] });
    twd.should(intro, "be.visible");
    const previous = await screenDom.findByRole("button", { name: "Previous slide" });
    twd.should(previous, "be.disabled");

    for (const heading of slideHeadings.slice(1)) {
      const next = await screenDom.findByRole("button", { name: "Next slide" });
      await user.click(next);
      const title = await screenDom.findByRole("heading", { level: 1, name: heading });
      twd.should(title, "be.visible");
    }

    expect(screenDom.queryByRole("button", { name: "Next slide" })).to.equal(null);
    const watchAgain = await screenDom.findByRole("button", { name: "Watch again" });
    twd.should(watchAgain, "be.visible");
    const goodbye = await screenDom.findByText("新年快乐！明年见！");
    twd.should(goodbye, "be.visible");
    await twd.url().should("contain.url", "?slide=10");
  });

  it("should frame the start of the recap around our classes", async () => {
    await twd.visit("/");
    const subtitle = await screenDom.findByText("Our year of Chinese classes");
    twd.should(subtitle, "be.visible");

    await twd.visit("/?slide=2");
    const kicker = await screenDom.findByText("Our first class");
    twd.should(kicker, "be.visible");
    const firstWord = await screenDom.findByText("The first word we wrote down:");
    twd.should(firstWord, "be.visible");
    const later = await screenDom.findByText("15 classes later, this is what we covered.");
    twd.should(later, "be.visible");
  });

  it("should show the numbers and the word of the year computed from the class notes", async () => {
    const user = userEvent.setup();
    await twd.visit("/?slide=3");

    const classes = await screenDom.findByRole("group", { name: "15 classes" });
    twd.should(classes, "be.visible");
    const words = await screenDom.findByRole("group", { name: "338 words written down" });
    twd.should(words, "be.visible");
    const sentences = await screenDom.findByRole("group", { name: "136 example sentences" });
    twd.should(sentences, "be.visible");

    await user.click(await screenDom.findByRole("button", { name: "Next slide" }));
    const word = await screenDom.findByRole("heading", { level: 1, name: "邻居" });
    twd.should(word, "be.visible");
    const meaning = await screenDom.findByText("lín jū · neighbor");
    twd.should(meaning, "be.visible");
    const count = await screenDom.findByText("It came up in 6 different classes.");
    twd.should(count, "be.visible");
    expect(screenDom.queryByText(/neighbours in Chinese/)).to.equal(null);
  });

  it("should include the last class of the year in the topics and the timeline", async () => {
    const user = userEvent.setup();
    await twd.visit("/?slide=3");
    const range = await screenDom.findByText("From 31 August 2026 to 15 December 2026");
    twd.should(range, "be.visible");

    await twd.visit("/?slide=5");
    const transport = await screenDom.findByText("Getting around");
    twd.should(transport, "be.visible");
    const transportWords = await screenDom.findByText("出租车 · 地铁 · 火车 · 高铁 · 自行车");
    twd.should(transportWords, "be.visible");

    await user.click(await screenDom.findByRole("button", { name: "Next slide" }));
    const december = await screenDom.findByText("Food, health and getting around the city");
    twd.should(december, "be.visible");
  });

  it("should move with the keyboard arrows and restart from the last slide", async () => {
    const user = userEvent.setup();
    await twd.visit("/?slide=10");

    await user.click(await screenDom.findByRole("button", { name: "Watch again" }));
    const intro = await screenDom.findByRole("heading", { level: 1, name: slideHeadings[0] });
    twd.should(intro, "be.visible");
    await twd.url().should("not.contain.url", "slide=");

    await user.keyboard("{ArrowRight}");
    const start = await screenDom.findByRole("heading", { level: 1, name: slideHeadings[1] });
    twd.should(start, "be.visible");
    await twd.url().should("contain.url", "?slide=2");

    await user.keyboard("{ArrowLeft}");
    const back = await screenDom.findByRole("heading", { level: 1, name: slideHeadings[0] });
    twd.should(back, "be.visible");
  });

  it("should open a slide from a direct link and fall back to the intro for unknown ones", async () => {
    await twd.visit("/?slide=9");
    const listening = await screenDom.findByRole("heading", { level: 1, name: "Listening" });
    twd.should(listening, "be.visible");
    const question = await screenDom.findByText("你明白了吗？");
    twd.should(question, "be.visible");
    const answer = await screenDom.findByText("我明白一些。");
    twd.should(answer, "be.visible");
    expect(screenDom.queryByText("我听到了……一点儿。")).to.equal(null);

    await twd.visit("/?slide=99");
    const intro = await screenDom.findByRole("heading", { level: 1, name: slideHeadings[0] });
    twd.should(intro, "be.visible");
  });
});
