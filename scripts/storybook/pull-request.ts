import z from "zod";

import { call } from "./api.ts";

const MARK = "<!-- storybook-preview -->";

const Comments = z.array(z.object({ body: z.string(), id: z.number() }));

export interface Thread {
  api: string;
  number: number;
  repository: string;
  token: string;
}

export interface PullRequest {
  amend: (text: string) => Promise<void>;
  comment: (text: string) => Promise<void>;
  number: number;
}

export const createPullRequest = ({ api, number, repository, token }: Thread): PullRequest => {
  const issues = `${api}/repos/${repository}/issues`;

  const mine = async (): Promise<number | undefined> => {
    const comments = Comments.parse(await call({ token, url: `${issues}/${number}/comments?per_page=100` }));
    return comments.findLast(({ body }) => body.includes(MARK))?.id;
  };

  const rewrite = async (id: number, text: string): Promise<void> => {
    await call({ body: { body: `${text}\n${MARK}` }, method: "PATCH", token, url: `${issues}/comments/${id}` });
  };

  return {
    amend: async (text) => {
      const id = await mine();
      if (id) await rewrite(id, text);
    },
    comment: async (text) => {
      const id = await mine();
      if (id) return rewrite(id, text);
      await call({ body: { body: `${text}\n${MARK}` }, method: "POST", token, url: `${issues}/${number}/comments` });
    },
    number,
  };
};
