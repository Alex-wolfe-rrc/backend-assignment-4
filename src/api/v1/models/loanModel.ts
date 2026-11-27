/**
 * Represents the possible statuses of a loan application.
 */
export type LoanStatus = "pending" | "under_review" | "flagged";

/**
 * Represents a high-risk loan application.
 */
export interface Loan {
    id: number;
    applicant: string;
    amount: number;
    status: LoanStatus;
    createdAt: string;
}