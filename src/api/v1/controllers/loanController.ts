import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import * as loanService from "../services/loanService";
import { Loan } from "../models/loanModel";

/**
 * gets all loan applications.
 */
export const getAllLoans = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const loans: Loan[] = loanService.getAllLoans();

        res.status(HTTP_STATUS.OK).json({
            message: "Loan applications retrieved",
            count: loans.length,
            data: loans,
        });
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Retrieves a single loan application.
 */
export const getLoanById = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const id: number = Number(req.params.id);
        const loan: Loan = loanService.getLoanById(id);

        res.status(HTTP_STATUS.OK).json({
            message: "Loan application retrieved",
            data: loan,
        });
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Creates a new loan application.
 */
export const createLoan = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const { applicant, amount } = req.body;

        const newLoan: Loan = loanService.createLoan({
            applicant,
            amount,
        });

        res.status(HTTP_STATUS.CREATED).json({
            message: "Loan application created",
            data: newLoan,
        });
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Updates an existing loan application.
 */
export const updateLoan = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const id: number = Number(req.params.id);
        const { applicant, amount, status } = req.body;

        const updatedLoan: Loan = loanService.updateLoan(id, {
            applicant,
            amount,
            status,
        });

        res.status(HTTP_STATUS.OK).json({
            message: "Loan application updated",
            data: updatedLoan,
        });
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Deletes a loan application.
 */
export const deleteLoan = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const id: number = Number(req.params.id);

        loanService.deleteLoan(id);

        res.status(HTTP_STATUS.OK).json({
            message: "Loan application deleted",
        });
    } catch (error: unknown) {
        next(error);
    }
};
