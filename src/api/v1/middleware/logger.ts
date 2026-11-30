import morgan, { StreamOptions } from "morgan";
import fs from "fs";
import path from "path";
import { RequestHandler } from "express";

const logsDir: string = path.join(__dirname, "../../../logs");

/**
 * Creates a logging stream that appends messages to a file.
 */
const createLogStream = (filename: string): StreamOptions => ({
    write: (message: string): void => {
        fs.mkdirSync(logsDir, { recursive: true });

        fs.appendFileSync(
            path.join(logsDir, filename),
            message
        );
    },
});

const logFormat: string =
    ":date[iso] :method :safe-path :status :response-time ms";

morgan.token("safe-path", (req): string => {
    return (req.url ?? "").split("?")[0];
});

const accessLogger: RequestHandler = morgan(logFormat, {
    stream: createLogStream("access.log"),
});

const errorLogger: RequestHandler = morgan(logFormat, {
    stream: createLogStream("error.log"),
    skip: (_req, res): boolean => res.statusCode < 400,
});

const consoleLogger: RequestHandler = morgan(logFormat);

export { accessLogger, errorLogger, consoleLogger };