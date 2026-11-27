import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { itemSchemas } from "../validations/loanValidation";
import * as itemController from "../controllers/loanController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const router: Router = express.Router();

// "/api/v1/items" prefixes all below routes
router.get(
    "/",
    authenticate,
    itemController.getAllItems);

router.post(
    "/",
    authenticate,
    isAuthorized({hasRole: ["admin", "manager"]}),
    validateRequest(itemSchemas.create),
    itemController.createItem
);

router.put(
    "/:id",
    authenticate,
    isAuthorized({hasRole: ["admin", "manager"], allowSameUser: true}),
    validateRequest(itemSchemas.update),
    itemController.updateItem
);
router.delete(
    "/:id",
    authenticate,
    isAuthorized({hasRole: ["admin", "manager"]}),
    itemController.deleteItem);

export default router;
