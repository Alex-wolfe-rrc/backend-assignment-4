import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { loanSchemas } from "../validations/loanValidation";
import * as loanController from "../controllers/loanController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const router: Router = express.Router();

// Retrieve all loan applications
router.get(
    "/",
    authenticate,
    isAuthorized({ hasRole: ["officer", "manager", "admin"] }),
    loanController.getAllLoans
);

// Retrieve a single loan application
router.get(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["officer", "manager", "admin"] }),
    validateRequest(loanSchemas.byId),
    loanController.getLoanById
);

// Create a loan application
router.post(
    "/",
    authenticate,
    isAuthorized({ hasRole: ["manager", "admin"] }),
    validateRequest(loanSchemas.create),
    loanController.createLoan
);

// Update a loan application
router.put(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["manager", "admin"] }),
    validateRequest(loanSchemas.update),
    loanController.updateLoan
);

// Delete a loan application
router.delete(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["admin"] }),
    validateRequest(loanSchemas.byId),
    loanController.deleteLoan
);

export default router;