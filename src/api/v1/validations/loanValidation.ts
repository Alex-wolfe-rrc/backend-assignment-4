import Joi from "joi";
import { RequestSchema } from "../middleware/validate";

/**
 * Loan validation schemas organized by request type.
 */
export const loanSchemas: Record<string, RequestSchema> = {
    byId: {
        params: Joi.object({
            id: Joi.number().integer().positive().required(),
        }),
    },
    create: {
        body: Joi.object({
            applicant: Joi.string().trim().required().messages({
                "any.required": "Applicant is required",
                "string.empty": "Applicant cannot be empty",
            }),
            amount: Joi.number().positive().required().messages({
                "any.required": "Amount is required",
                "number.positive": "Amount must be greater than 0",
            }),
        }),
    },


    update: {
        params: Joi.object({
            id: Joi.number().integer().positive().required(),
        }),
        body: Joi.object({
            applicant: Joi.string().trim().optional(),
            amount: Joi.number().positive().optional(),
            status: Joi.string()
                .valid("pending", "under_review", "flagged")
                .optional(),
        }).min(1),
    },
};