export interface Call {
  body?: unknown;
  method?: "GET" | "PATCH" | "POST";
  token: string;
  url: string;
}

export const call = async ({ body, method = "GET", token, url }: Call): Promise<unknown> => {
  const response = await fetch(url, {
    body: body ? JSON.stringify(body) : undefined,
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    method,
  });
  if (!response.ok) throw new Error(`${method} ${url} answered ${response.status}.`);
  return response.json();
};
