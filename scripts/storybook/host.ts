import { execFile } from "node:child_process";
import { readFileSync } from "node:fs";
import { promisify } from "node:util";

import z from "zod";

import { call } from "./api.ts";

const ROOT = new URL("../../", import.meta.url);

const Route = z.object({ custom_domain: z.boolean().optional(), pattern: z.string() });
const Config = z.object({ name: z.string(), routes: z.array(Route).default([]) });
const Subdomain = z.object({ result: z.object({ subdomain: z.string() }) });
const Published = z.object({ preview: z.object({ urls: z.tuple([z.url()], z.url()) }) });

export interface Account {
  api: string;
  id: string;
  token: string;
}

export interface Deploy {
  assets?: string;
  message: string;
}

export interface Preview {
  message: string;
  name: string;
}

export interface Host {
  deploy: (deploy: Deploy) => Promise<void>;
  preview: (preview: Preview) => Promise<string>;
  unpreview: (name: string) => Promise<void>;
  urls: () => Promise<string[]>;
}

const run = promisify(execFile);

const wrangler = async (args: string[]): Promise<string> => {
  const { stdout } = await run("pnpm", ["exec", "wrangler", ...args], { cwd: ROOT });
  return stdout;
};

// Wrangler prints its upload progress on stdout ahead of the object that --json asks for.
const jsonIn = (output: string): unknown => JSON.parse(/^\{$.*^\}$/ms.exec(output)?.[0] ?? output);

export const createHost = ({ api, id, token }: Account): Host => {
  const { name: worker, routes } = Config.parse(JSON.parse(readFileSync(new URL("wrangler.json", ROOT), "utf8")));

  return {
    deploy: async ({ assets, message }) => {
      const source = assets ? ["--assets", assets] : [];
      console.log(await wrangler(["deploy", ...source, "--message", message]));
    },
    preview: async ({ message, name }) => {
      const output = await wrangler(["preview", "--name", name, "--message", message, "--json"]);
      return Published.parse(jsonIn(output)).preview.urls[0];
    },
    unpreview: async (name) => {
      console.log(await wrangler(["preview", "delete", "--name", name, "--skip-confirmation"]));
    },
    urls: async () => {
      const { result } = Subdomain.parse(await call({ token, url: `${api}/accounts/${id}/workers/subdomain` }));
      const domains = routes.filter((route) => route.custom_domain).map((route) => `https://${route.pattern}`);
      return [`https://${worker}.${result.subdomain}.workers.dev`, ...domains];
    },
  };
};
