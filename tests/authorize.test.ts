import { Request, Response, NextFunction } from "express";
import isAuthorized from "../src/api/v1/middleware/authorize";
import { AuthorizationError } from "../src/api/v1/errors/errors";

describe("Authorization Middleware", (): void => {
    let req: Request;
    let res: Response;
    let next: jest.MockedFunction<NextFunction>;

    beforeEach((): void => {
        req = {
            params: {},
        } as Request;

        res = {
            locals: {},
        } as Response;

        next = jest.fn();
    });

    it("should allow an administrator", (): void => {
        res.locals.role = "admin";

        isAuthorized({
            hasRole: ["admin"],
        })(req, res, next);

        expect(next).toHaveBeenCalledWith();
    });

    it("should allow one of multiple permitted roles", (): void => {
        res.locals.role = "manager";

        isAuthorized({
            hasRole: ["manager", "admin"],
        })(req, res, next);

        expect(next).toHaveBeenCalledWith();
    });

    it("should reject an insufficient role", (): void => {
        res.locals.role = "officer";

        isAuthorized({
            hasRole: ["manager", "admin"],
        })(req, res, next);

        expect(next).toHaveBeenCalledWith(
            expect.any(AuthorizationError)
        );

        expect(next).toHaveBeenCalledWith(
            expect.objectContaining({
                statusCode: 403,
                code: "INSUFFICIENT_ROLE",
            })
        );
    });

    it("should reject a user without a role", (): void => {
        isAuthorized({
            hasRole: ["admin"],
        })(req, res, next);

        expect(next).toHaveBeenCalledWith(
            expect.objectContaining({
                statusCode: 403,
                code: "ROLE_NOT_FOUND",
            })
        );
    });

    it("should allow access to the same user when enabled", (): void => {
        req.params.id = "test-user";
        res.locals.uid = "test-user";
        res.locals.role = "officer";

        isAuthorized({
            hasRole: ["admin"],
            allowSameUser: true,
        })(req, res, next);

        expect(next).toHaveBeenCalledWith();
    });

    it("should reject access to a different user", (): void => {
        req.params.id = "another-user";
        res.locals.uid = "test-user";
        res.locals.role = "officer";

        isAuthorized({
            hasRole: ["admin"],
            allowSameUser: true,
        })(req, res, next);

        expect(next).toHaveBeenCalledWith(
            expect.objectContaining({
                statusCode: 403,
                code: "INSUFFICIENT_ROLE",
            })
        );
    });
});