import { Request, Response, NextFunction } from "express";
import { DecodedIdToken } from "firebase-admin/auth";
import { auth } from "../src/config/firebaseConfig";
import authenticate from "../src/api/v1/middleware/authenticate";
import { AuthenticationError } from "../src/api/v1/errors/errors";

describe("Authentication Middleware", (): void => {
    let req: Request;
    let res: Response;
    let next: jest.MockedFunction<NextFunction>;

    beforeEach((): void => {
        req = {
            headers: {},
        } as Request;

        res = {
            locals: {},
        } as Response;

        next = jest.fn();

        jest.resetAllMocks();
    });

    it("should authenticate a valid token", async (): Promise<void> => {
        req.headers.authorization = "Bearer valid-token";

        jest.mocked(auth.verifyIdToken).mockResolvedValue({
            uid: "test-user",
            role: "officer",
        } as unknown as DecodedIdToken);

        await authenticate(req, res, next);

        expect(auth.verifyIdToken).toHaveBeenCalledWith("valid-token");
        expect(res.locals.uid).toBe("test-user");
        expect(res.locals.role).toBe("officer");
        expect(next).toHaveBeenCalledWith();
    });

    it("should reject a missing token", async (): Promise<void> => {
        await authenticate(req, res, next);

        expect(next).toHaveBeenCalledWith(
            expect.any(AuthenticationError)
        );

        expect(next).toHaveBeenCalledWith(
            expect.objectContaining({
                statusCode: 401,
                code: "TOKEN_NOT_FOUND",
            })
        );

        expect(auth.verifyIdToken).not.toHaveBeenCalled();
    });

    it("should reject an invalid token", async (): Promise<void> => {
        req.headers.authorization = "Bearer invalid-token";

        jest.mocked(auth.verifyIdToken).mockRejectedValue(
            new Error("Invalid token")
        );

        await authenticate(req, res, next);

        expect(next).toHaveBeenCalledWith(
            expect.objectContaining({
                statusCode: 401,
                code: "TOKEN_INVALID",
            })
        );
    });

    it("should reject an expired token", async (): Promise<void> => {
        req.headers.authorization = "Bearer expired-token";

        jest.mocked(auth.verifyIdToken).mockRejectedValue({
            code: "auth/id-token-expired",
        });

        await authenticate(req, res, next);

        expect(next).toHaveBeenCalledWith(
            expect.objectContaining({
                statusCode: 401,
                code: "TOKEN_EXPIRED",
            })
        );
    });

    it("should reject an incorrectly formatted header", async (): Promise<void> => {
        req.headers.authorization = "invalid-header";

        await authenticate(req, res, next);

        expect(next).toHaveBeenCalledWith(
            expect.objectContaining({
                statusCode: 401,
                code: "TOKEN_NOT_FOUND",
            })
        );

        expect(auth.verifyIdToken).not.toHaveBeenCalled();
    });
});