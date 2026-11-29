import express, { Express } from "express";
import request, { Response } from "supertest";
import errorHandler from "../src/api/v1/middleware/errorHandler";
import {
    AuthenticationError,
    AuthorizationError,
    ValidationError,
    ServiceError,
} from "../src/api/v1/errors/errors";

const app: Express = express();

app.get("/authentication", () => {
    throw new AuthenticationError(
        "Unauthorized: No token provided",
        "TOKEN_NOT_FOUND"
    );
});

app.get("/authorization", () => {
    throw new AuthorizationError(
        "Forbidden: Insufficient role",
        "INSUFFICIENT_ROLE"
    );
});

app.get("/validation", () => {
    throw new ValidationError("Invalid request data");
});

app.get("/not-found", () => {
    throw new ServiceError(
        "Loan application not found",
        "LOAN_NOT_FOUND",
        404
    );
});

app.get("/unexpected", () => {
    throw new Error("Sensitive internal error");
});

app.use(errorHandler);

describe("Global Error Handler", (): void => {
    it("should handle authentication errors", async (): Promise<void> => {
        const response: Response = await request(app)
            .get("/authentication");

        expect(response.status).toBe(401);
        expect(response.body.success).toBe(false);
        expect(response.body.error.code).toBe("TOKEN_NOT_FOUND");
    });

    it("should handle authorization errors", async (): Promise<void> => {
        const response: Response = await request(app)
            .get("/authorization");

        expect(response.status).toBe(403);
        expect(response.body.error.code).toBe("INSUFFICIENT_ROLE");
    });

    it("should handle validation errors", async (): Promise<void> => {
        const response: Response = await request(app)
            .get("/validation");

        expect(response.status).toBe(400);
        expect(response.body.error.code).toBe("VALIDATION_ERROR");
    });

    it("should handle missing resources", async (): Promise<void> => {
        const response: Response = await request(app)
            .get("/not-found");

        expect(response.status).toBe(404);
        expect(response.body.error.code).toBe("LOAN_NOT_FOUND");
        expect(response.body.timestamp).toBeDefined();
    });

    it("should hide unexpected internal error details", async (): Promise<void> => {
        const response: Response = await request(app)
            .get("/unexpected");

        expect(response.status).toBe(500);
        expect(response.body.error.message).toBe(
            "An unexpected error occurred"
        );
        expect(response.body.error.code).toBe("UNKNOWN_ERROR");
        expect(response.body.stack).toBeUndefined();
    });
});
