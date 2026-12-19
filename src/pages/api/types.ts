export type ApiResponse = { status(code: number): { json(data: unknown): void } };
export type QueryRequest = { query: Record<string, string | undefined> };
