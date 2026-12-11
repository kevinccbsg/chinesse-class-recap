import { screenDom, twd } from "twd-js";
import { describe, it } from "twd-js/runner";

describe("App", () => {
  it("should render the main heading", async () => {
    await twd.visit("/");
    const heading = await screenDom.findByRole("heading", { level: 1, name: "新年快乐" });
    twd.should(heading, "be.visible");
  });
});
