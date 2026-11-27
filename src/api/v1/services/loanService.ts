import { Loan } from "../models/loanModel";
import { loans } from "../data/loans";
import { ServiceError } from "../errors/errors";
import { HTTP_STATUS } from "../../../constants/httpConstants";

let nextId: number = Math.max(...loans.map((loan) => loan.id), 0) + 1;

/**
 * Gets all loan applications.
 */
export const getAllLoans = (): Loan[] => {
    return structuredClone(loans);
};

/**
 * Gets a loan application by ID.
 */
export const getLoanById = (id: number): Loan => {
    const loan: Loan | undefined = loans.find(
        (loan) => loan.id === id
    );

    if (!loan) {
        throw new ServiceError(
            "Loan application not found",
            "LOAN_NOT_FOUND",
            HTTP_STATUS.NOT_FOUND
        );
    }

    return structuredClone(loan);
};

/**
 * Creates a new loan application.
 */
export const createLoan = (loanData: {
    applicant: string;
    amount: number;
}): Loan => {
    const newLoan: Loan = {
        id: nextId++,
        applicant: loanData.applicant,
        amount: loanData.amount,
        status: "pending",
        createdAt: new Date().toISOString(),
    };

    loans.push(newLoan);

    return structuredClone(newLoan);
};

/**
 * Updates an existing loan application.
 */
export const updateLoan = (
    id: number,
    loanData: Partial<Pick<Loan, "applicant" | "amount" | "status">>
): Loan => {
    const loan: Loan = getLoanById(id);

    if (loanData.applicant !== undefined) {
        loan.applicant = loanData.applicant;
    }

    if (loanData.amount !== undefined) {
        loan.amount = loanData.amount;
    }

    if (loanData.status !== undefined) {
        loan.status = loanData.status;
    }

    const index: number = loans.findIndex(
        (loan) => loan.id === id
    );

    loans[index] = loan;

    return structuredClone(loan);
};

/**
 * Deletes a loan application.
 */
export const deleteLoan = (id: number): void => {
    getLoanById(id);

    const index: number = loans.findIndex(
        (loan) => loan.id === id
    );

    loans.splice(index, 1);
};
