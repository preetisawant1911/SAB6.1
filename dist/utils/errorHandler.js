"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppError = void 0;
exports.logError = logError;
class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.name = "AppError";
    }
}
exports.AppError = AppError;
function logError(err) {
    if (err instanceof AppError) {
        console.error(`[AppError] ${err.message} (status: ${err.statusCode ?? "n/a"})`);
    }
    else if (err instanceof Error) {
        console.error(`[Error] ${err.message}`);
    }
    else {
        console.error(`[Unknown Error]`, err);
    }
}
