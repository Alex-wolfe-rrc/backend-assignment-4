import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { loanSchemas } from "../validations/loanValidation";
import * as loanController from "../controllers/loanController";

const router: Router = express.Router();

// GET all loan applications
router.get("/", loanController.getAllLoans);

// GET a single loan application
router.get(
    "/:id",
    validateRequest(loanSchemas.byId),
    loanController.getLoanById
);

// POST a new loan application
router.post(
    "/",
    validateRequest(loanSchemas.create),
    loanController.createLoan
);

// PUT an existing loan application
router.put(
    "/:id",
    validateRequest(loanSchemas.update),
    loanController.updateLoan
);

// DELETE a loan application
router.delete(
    "/:id",
    validateRequest(loanSchemas.byId),
    loanController.deleteLoan
);

export default router;
