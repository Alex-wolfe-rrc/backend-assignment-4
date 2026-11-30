import { ValidationResult } from "joi";
import { loanSchemas } from "../src/api/v1/validations/loanValidation";

describe("Loan Validation", () => {
    it("should accept valid loan application data", () => {
        const result: ValidationResult = loanSchemas.create.body!.validate({
            applicant: "Test User",
            amount: 75000,
        });

        expect(result.error).toBeUndefined();
    });

    it("should reject a missing applicant", () => {
        const result: ValidationResult = loanSchemas.create.body!.validate({
            amount: 75000,
        });

        expect(result.error).toBeDefined();
    });

    it("should reject a negative loan amount", () => {
        const result: ValidationResult = loanSchemas.create.body!.validate({
            applicant: "Test User",
            amount: -100,
        });

        expect(result.error).toBeDefined();
    });

    it("should reject a zero loan amount", () => {
        const result: ValidationResult = loanSchemas.create.body!.validate({
            applicant: "Test User",
            amount: 0,
        });

        expect(result.error).toBeDefined();
    });

    it("should accept a valid status update", () => {
        const result: ValidationResult = loanSchemas.update.body!.validate({
            status: "under_review",
        });

        expect(result.error).toBeUndefined();
    });

    it("should reject an invalid loan status", () => {
        const result: ValidationResult = loanSchemas.update.body!.validate({
            status: "invalid",
        });

        expect(result.error).toBeDefined();
    });

    it("should reject an empty update", () => {
        const result: ValidationResult = loanSchemas.update.body!.validate({});

        expect(result.error).toBeDefined();
    });
});