import z from "zod";

import { createHost, type Host } from "./storybook/host.ts";
import { createPullRequest, type PullRequest } from "./storybook/pull-request.ts";

const SECRET = "this repository secret is not set";

const Env = z.object({
  CLOUDFLARE_ACCOUNT_ID: z.string().min(1, SECRET),
  CLOUDFLARE_API_TOKEN: z.string().min(1, SECRET),
  GITHUB_API_URL: z.url(),
  GITHUB_REPOSITORY: z.string(),
  GITHUB_TOKEN: z.string(),
  STORYBOOK_BEFORE: z.string().default(""),
  STORYBOOK_COMMIT: z.string().min(7),
});

const Whole = z.enum(["production"]);
const Scoped = z.enum(["preview", "remove"]);
const Args = z.union([z.tuple([Whole]), z.tuple([Scoped, z.coerce.number().int().positive()])], {
  error: "Expected production, preview <pull request number> or remove <pull request number>.",
});

interface Site {
  commit: string;
  host: Host;
}

interface Review extends Site {
  previous: string;
  pullRequest: PullRequest;
}

const WHOLE: { [C in z.infer<typeof Whole>]: (site: Site) => Promise<void> } = {
  production: ({ commit, host }) => host.deploy(commit),
};

const unpreview = (host: Host, name: string): Promise<void> =>
  host.unpreview(name).catch((error: unknown) => console.log(`No Preview named ${name} was deleted.`, error));

const SCOPED: { [C in z.infer<typeof Scoped>]: (review: Review) => Promise<void> } = {
  preview: async ({ commit, host, previous, pullRequest }) => {
    const url = await host.preview({ message: commit, name: commit });
    await pullRequest.comment(
      `**Storybook for this pull request**\n\n${url}\n\n` +
        `Built from \`${commit}\`. Each push replaces it with the new commit's Preview.`,
    );
    console.log(`Storybook Preview published at ${url}`);
    if (previous) await unpreview(host, previous);
  },
  remove: async ({ commit, host, pullRequest }) => {
    await unpreview(host, commit);
    await pullRequest.amend(
      "**Storybook for this pull request**\n\nThe Preview was deleted when the pull request closed.",
    );
  },
};

const main = async (): Promise<void> => {
  const args = Args.parse(process.argv.slice(2));
  const env = Env.parse(process.env);
  const site: Site = { commit: env.STORYBOOK_COMMIT.slice(0, 7), host: createHost() };
  if (args.length === 1) return WHOLE[args[0]](site);

  const [command, number] = args;
  const pullRequest = createPullRequest({
    api: env.GITHUB_API_URL,
    number,
    repository: env.GITHUB_REPOSITORY,
    token: env.GITHUB_TOKEN,
  });
  return SCOPED[command]({ ...site, previous: env.STORYBOOK_BEFORE.slice(0, 7), pullRequest });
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
