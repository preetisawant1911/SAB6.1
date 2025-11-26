export class AppError extends Error {
  constructor(message: string, public statusCode?: number) {
    super(message);
    this.name = "AppError";
  }
}

export function logError(err: unknown): void {
  if (err instanceof AppError) {
    console.error(`[AppError] ${err.message} (status: ${err.statusCode ?? "n/a"})`);
  } else if (err instanceof Error) {
    console.error(`[Error] ${err.message}`);
  } else {
    console.error(`[Unknown Error]`, err);
  }
}
