import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import type { Host } from "./host.ts";

const PAGE = new URL("./lock-page/", import.meta.url);
const HOW = "Turn on Cloudflare Access as The private Storybook in README.md says, then run this workflow again.";

export type Answer = "locked" | "lockpage" | "missing" | "open" | "unknown";

export interface Guard {
  host: Host;
  timeout: number;
}

export interface Lock {
  answerAt: (url: string) => Promise<Answer>;
  ensure: () => Promise<void>;
}

const REFUSAL: { [A in Exclude<Answer, "locked">]: (url: string) => string } = {
  lockpage: (url) => `Cloudflare Access is not on yet, so ${url} shows a lock page. ${HOW}`,
  missing: (url) => `Nothing was published at ${url}, so it now shows a lock page. ${HOW}`,
  open: (url) => `The Storybook at ${url} was open to anyone, so it was replaced with a lock page. ${HOW}`,
  unknown: (url) =>
    `Could not tell whether ${url} is behind Cloudflare Access, so nothing was uploaded. ` +
    "Open it in a private window: it must ask you to sign in.",
};

export const createLock = ({ host, timeout }: Guard): Lock => {
  const page = readFileSync(new URL("index.html", PAGE), "utf8");

  const answerAt = async (url: string): Promise<Answer> => {
    const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(timeout) });
    if (response.status === 404) return "missing";
    if (response.status === 200) return (await response.text()) === page ? "lockpage" : "open";
    const target = URL.parse(response.headers.get("location") ?? "");
    return target?.hostname.endsWith(".cloudflareaccess.com") ? "locked" : "unknown";
  };

  return {
    answerAt,
    ensure: async () => {
      const url = await host.url();
      const answer = await answerAt(url);
      if (answer === "locked") return;
      if (answer === "missing" || answer === "open") {
        await host.deploy({ assets: fileURLToPath(PAGE), message: "Lock page: Cloudflare Access is not on" });
      }
      throw new Error(REFUSAL[answer](url));
    },
  };
};
