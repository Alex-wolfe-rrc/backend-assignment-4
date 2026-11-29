import morgan, { StreamOptions } from "morgan";
import fs from "fs";
import path from "path";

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

// Record the request method, path, status and response time.
const logFormat: string =
    ":date[iso] :method :safe-path :status :response-time ms";

// Exclude query strings that could contain sensitive information.
morgan.token("safe-path", (req): string => {
    return (req.url ?? "").split("?")[0];
});

// Record all requests.
const accessLogger = morgan(logFormat, {
    stream: createLogStream("access.log"),
});

// Record only unsuccessful requests.
const errorLogger = morgan(logFormat, {
    stream: createLogStream("error.log"),
    skip: (_req, res): boolean => res.statusCode < 400,
});

// Log requests to the console during development.
const consoleLogger = morgan(logFormat);

export { accessLogger, errorLogger, consoleLogger };