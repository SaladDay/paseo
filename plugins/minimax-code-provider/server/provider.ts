import { runAcpProvider } from "@getpaseo/plugin/server/acp";
import type { ProviderRegistration } from "@getpaseo/plugin/server/provider";

export function createMiniMaxCodeProvider(): ProviderRegistration {
  return runAcpProvider({
    id: "minimax-code",
    label: "MiniMax Code",
    description: "MiniMax's coding agent for the terminal",
    icon: "icon.svg",
    command: ["mcode", "acp"],
  });
}
