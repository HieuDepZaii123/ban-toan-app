export type ApiRequest = {
  body: { question?: unknown; mode?: unknown };
  query: Record<string, string | undefined>;
};
export type ApiResponse = {
  status(code: number): ApiResponse;
  json(body: unknown): unknown;
};
