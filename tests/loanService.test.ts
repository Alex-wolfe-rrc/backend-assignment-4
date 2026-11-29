import * as loanService from "../src/api/v1/services/loanService";
import { Loan } from "../src/api/v1/models/loanModel";
import { loans } from "../src/api/v1/data/loans";
import { ServiceError } from "../src/api/v1/errors/errors";

const initialLoans: Loan[] = structuredClone(loans);

describe("Loan Service", () => {
    beforeEach(() => {
        loans.splice(0, loans.length, ...structuredClone(initialLoans));
    });

    it("should retrieve all loan applications", () => {
        const result: Loan[] = loanService.getAllLoans();

        expect(result).toHaveLength(4);
    });

    it("should retrieve a loan by ID", () => {
        const result: Loan = loanService.getLoanById(1);

        expect(result.applicant).toBe("John Smith");
        expect(result.amount).toBe(50000);
    });

    it("should throw an error when a loan does not exist", () => {
        expect(() => loanService.getLoanById(999)).toThrow(
            ServiceError
        );
    });

    it("should create a loan application", () => {
        const result: Loan = loanService.createLoan({
            applicant: "Test User",
            amount: 75000,
        });

        expect(result.applicant).toBe("Test User");
        expect(result.amount).toBe(75000);
        expect(result.status).toBe("pending");
        expect(result.createdAt).toBeDefined();
        expect(loans).toHaveLength(5);
    });

    it("should update a loan application", () => {
        const result: Loan = loanService.updateLoan(1, {
            status: "under_review",
        });

        expect(result.status).toBe("under_review");
        expect(result.applicant).toBe("John Smith");
    });

    it("should delete a loan application", () => {
        loanService.deleteLoan(2);

        expect(loans).toHaveLength(3);
        expect(() => loanService.getLoanById(2)).toThrow(
            ServiceError
        );
    });
});