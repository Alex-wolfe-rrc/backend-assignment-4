import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/errors";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import { errorResponse } from "../models/responseModel";
import { getErrorMessage } from "../utils/errorUtils";

/**
 * Global middleware for handling application errors.
 */
const errorHandler = (
    err: unknown,
    _req: Request,
    res: Response,
    next: NextFunction
): void => {
    if (res.headersSent) {
        next(err);
        return;
    }

    if (err instanceof AppError) {
        res.status(err.statusCode).json(
            errorResponse(err.message, err.code)
        );
        return;
    }
    
    if (process.env.NODE_ENV === "production") {
        console.error("Unexpected application error");
    } else if (process.env.NODE_ENV !== "test") {
        console.error(`Error: ${getErrorMessage(err)}`);

        if (err instanceof Error) {
            console.error(err.stack);
        }
    }

    res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json(
        errorResponse(
            "An unexpected error occurred",
            "UNKNOWN_ERROR"
        )
    );
};

export default errorHandler;