import { execFile } from "node:child_process";
import { promisify } from "node:util";

import z from "zod";

const ROOT = new URL("../../", import.meta.url);

const Published = z.object({ preview: z.object({ urls: z.tuple([z.url()], z.url()) }) });

export interface Preview {
  message: string;
  name: string;
}

export interface Host {
  deploy: (message: string) => Promise<void>;
  preview: (preview: Preview) => Promise<string>;
  unpreview: (name: string) => Promise<void>;
}

const run = promisify(execFile);

const wrangler = async (args: string[]): Promise<string> => {
  const { stdout } = await run("pnpm", ["exec", "wrangler", ...args], { cwd: ROOT });
  return stdout;
};

// Wrangler prints its upload progress on stdout ahead of the object that --json asks for.
const jsonIn = (output: string): unknown => JSON.parse(/^\{$.*^\}$/ms.exec(output)?.[0] ?? output);

export const createHost = (): Host => ({
  deploy: async (message) => {
    console.log(await wrangler(["deploy", "--message", message]));
  },
  preview: async ({ message, name }) => {
    const output = await wrangler(["preview", "--name", name, "--message", message, "--json"]);
    return Published.parse(jsonIn(output)).preview.urls[0];
  },
  unpreview: async (name) => {
    console.log(await wrangler(["preview", "delete", "--name", name, "--skip-confirmation"]));
  },
});
