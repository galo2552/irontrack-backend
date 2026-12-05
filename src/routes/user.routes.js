import { Router } from "express";
import { UserController } from "../controllers/user.controller.js";
import { authenticate } from "../middlewares/authenticate.js";
import { authorize } from "../middlewares/authorize.js";
import { validate } from "../middlewares/validate.js";
import { createMemberSchema } from "../dtos/user.dto.js";

export const userRouter = Router();

userRouter.get("/", authenticate, authorize("TRAINER"), UserController.getAll);
userRouter.post(
  "/",
  authenticate,
  authorize("TRAINER"),
  validate(createMemberSchema),
  UserController.createMember
);
userRouter.delete("/:id", authenticate, authorize("TRAINER"), UserController.delete);