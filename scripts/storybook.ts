import z from "zod";

import { createHost, type Host } from "./storybook/host.ts";
import { createLock, type Lock } from "./storybook/lock.ts";
import { createPullRequest, type PullRequest } from "./storybook/pull-request.ts";

const SECRET = "this repository secret is not set";

const Env = z.object({
  CLOUDFLARE_ACCOUNT_ID: z.string().min(1, SECRET),
  CLOUDFLARE_API_BASE_URL: z.url().default("https://api.cloudflare.com/client/v4"),
  CLOUDFLARE_API_TOKEN: z.string().min(1, SECRET),
  GITHUB_API_URL: z.url(),
  GITHUB_REPOSITORY: z.string(),
  GITHUB_TOKEN: z.string(),
  STORYBOOK_ANSWER_TIMEOUT_MS: z.coerce.number().int().positive().default(20_000),
  STORYBOOK_COMMIT: z.string().min(7),
});

const Whole = z.enum(["lock", "production"]);
const Scoped = z.enum(["preview", "remove"]);
const Args = z.union([z.tuple([Whole]), z.tuple([Scoped, z.coerce.number().int().positive()])], {
  error: "Expected lock, production, preview <pull request number> or remove <pull request number>.",
});

interface Site {
  commit: string;
  host: Host;
  lock: Lock;
}

interface Review extends Site {
  name: string;
  pullRequest: PullRequest;
}

const WHOLE: { [C in z.infer<typeof Whole>]: (site: Site) => Promise<void> } = {
  lock: ({ lock }) => lock.ensure(),
  production: async ({ commit, host, lock }) => {
    await lock.ensure();
    await host.deploy({ message: commit });
    console.log(`Storybook published at ${(await host.urls()).join(" and ")}`);
  },
};

const SCOPED: { [C in z.infer<typeof Scoped>]: (review: Review) => Promise<void> } = {
  preview: async ({ commit, host, lock, name, pullRequest }) => {
    await lock.ensure();
    const url = await host.preview({ message: commit, name });
    if ((await lock.answerAt(url)) !== "locked") {
      await host.unpreview(name);
      throw new Error(
        `The Preview at ${url} was not behind Cloudflare Access, so it was deleted. ` +
          "In the Worker's Access tab choose All traffic, not Previews only.",
      );
    }
    await pullRequest.comment(
      `**Storybook for this pull request**\n\n${url}\n\n` +
        `Built from \`${commit}\`. The link stays the same and follows every push. ` +
        "It is private: Cloudflare asks you to sign in.",
    );
    console.log(`Storybook Preview published at ${url}`);
  },
  remove: async ({ host, name, pullRequest }) => {
    await host.unpreview(name).catch((error: unknown) => console.log(`No Preview named ${name} was deleted.`, error));
    await pullRequest.amend(
      "**Storybook for this pull request**\n\nThe Preview was deleted when the pull request closed.",
    );
  },
};

const main = async (): Promise<void> => {
  const args = Args.parse(process.argv.slice(2));
  const env = Env.parse(process.env);
  const host = createHost({
    api: env.CLOUDFLARE_API_BASE_URL,
    id: env.CLOUDFLARE_ACCOUNT_ID,
    token: env.CLOUDFLARE_API_TOKEN,
  });
  const site: Site = {
    commit: env.STORYBOOK_COMMIT.slice(0, 7),
    host,
    lock: createLock({ host, timeout: env.STORYBOOK_ANSWER_TIMEOUT_MS }),
  };
  if (args.length === 1) return WHOLE[args[0]](site);

  const [command, number] = args;
  const pullRequest = createPullRequest({
    api: env.GITHUB_API_URL,
    number,
    repository: env.GITHUB_REPOSITORY,
    token: env.GITHUB_TOKEN,
  });
  return SCOPED[command]({ ...site, name: `pr-${number}`, pullRequest });
};

const reasonOf = (error: unknown): string => {
  if (error instanceof z.ZodError) return z.prettifyError(error);
  if (error instanceof Error) return error.message;
  return String(error);
};

main().catch((error: unknown) => {
  console.error(`::error title=Storybook::${reasonOf(error).replaceAll("\n", "%0A")}`);
  process.exitCode = 1;
});
