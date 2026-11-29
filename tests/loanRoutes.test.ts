import request, { Response } from "supertest";
import app from "../src/app";
import { Loan } from "../src/api/v1/models/loanModel";
import { loans } from "../src/api/v1/data/loans";

const initialLoans: Loan[] = structuredClone(loans);

describe("Loan API Endpoints", () => {
    beforeEach(() => {
        loans.splice(0, loans.length, ...structuredClone(initialLoans));
    });

    it("should retrieve all loan applications", async () => {
        const response: Response = await request(app)
            .get("/api/v1/loans");

        expect(response.status).toBe(200);
        expect(response.body.message).toBe(
            "Loan applications retrieved"
        );
        expect(response.body.count).toBe(4);
        expect(response.body.data).toHaveLength(4);
    });

    it("should retrieve a loan by ID", async () => {
        const response: Response = await request(app)
            .get("/api/v1/loans/1");

        expect(response.status).toBe(200);
        expect(response.body.data.applicant).toBe("John Smith");
    });

    it("should create a loan application", async () => {
        const response: Response = await request(app)
            .post("/api/v1/loans")
            .send({
                applicant: "Test User",
                amount: 75000,
            });

        expect(response.status).toBe(201);
        expect(response.body.message).toBe(
            "Loan application created"
        );
        expect(response.body.data.applicant).toBe("Test User");
        expect(response.body.data.status).toBe("pending");
    });

    it("should update a loan application", async () => {
        const response: Response = await request(app)
            .put("/api/v1/loans/1")
            .send({
                status: "under_review",
            });

        expect(response.status).toBe(200);
        expect(response.body.data.status).toBe("under_review");
    });

    it("should delete a loan application", async () => {
        const response: Response = await request(app)
            .delete("/api/v1/loans/2");

        expect(response.status).toBe(200);
        expect(response.body.message).toBe(
            "Loan application deleted"
        );

        const checkResponse: Response = await request(app)
            .get("/api/v1/loans/2");

        expect(checkResponse.status).toBe(404);
    });

    it("should return 404 when a loan does not exist", async () => {
        const response: Response = await request(app)
            .get("/api/v1/loans/999");

        expect(response.status).toBe(404);
        expect(response.body.success).toBe(false);
        expect(response.body.error.code).toBe("LOAN_NOT_FOUND");
    });

    it("should reject invalid loan application data", async () => {
        const response: Response = await request(app)
            .post("/api/v1/loans")
            .send({
                applicant: "",
                amount: -100,
            });

        expect(response.status).toBe(400);
    });

    it("should reject an invalid loan ID", async () => {
        const response: Response = await request(app)
            .get("/api/v1/loans/abc");

        expect(response.status).toBe(400);
    });
});