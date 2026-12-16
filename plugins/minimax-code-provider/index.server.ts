import type { PluginServerContext } from "@getpaseo/plugin/server";
import { createMiniMaxCodeProvider } from "./server/provider.js";

export default function contribute(server: PluginServerContext) {
  server.registerProvider(createMiniMaxCodeProvider());
  return () => {};
}
