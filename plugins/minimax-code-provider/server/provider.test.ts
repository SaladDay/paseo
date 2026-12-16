import { describe, expect, it } from "vitest";
import { createMiniMaxCodeProvider } from "./provider.js";

describe("MiniMax Code provider", () => {
  // Sharing the ACP catalog id hides the catalog entry on hosts that bundle this provider.
  it("launches the installed mcode CLI under the ACP catalog id", () => {
    expect(createMiniMaxCodeProvider()).toMatchObject({
      id: "minimax-code",
      label: "MiniMax Code",
      command: ["mcode", "acp"],
    });
  });
});
