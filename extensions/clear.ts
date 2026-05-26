import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  pi.registerCommand("clear", {
    description: "Clear the conversation context by starting a fresh session and reloading pi resources",
    handler: async (_args, ctx) => {
      await ctx.waitForIdle();
      await ctx.newSession({
        withSession: async (newCtx) => {
          await newCtx.reload();
        },
      });
      return;
    },
  });
}
