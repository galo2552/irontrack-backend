import { Router } from "express";
import { RoutineController } from "../controllers/routine.controller.js";
import { authenticate } from "../middlewares/authenticate.js";
import { authorize } from "../middlewares/authorize.js";
import { validate } from "../middlewares/validate.js";
import {
  createRoutineSchema,
  updateRoutineSchema,
  progressSchema,
  duplicateDaySchema,
} from "../dtos/routine.dto.js";

export const routineRouter = Router();

routineRouter.get("/user/:userId", authenticate, RoutineController.getByUser);
routineRouter.post(
  "/",
  authenticate,
  authorize("TRAINER"),
  validate(createRoutineSchema),
  RoutineController.create
);
routineRouter.post(
  "/duplicate-day",
  authenticate,
  authorize("TRAINER"),
  validate(duplicateDaySchema),
  RoutineController.duplicateDay
);
routineRouter.put(
  "/:id",
  authenticate,
  authorize("TRAINER"),
  validate(updateRoutineSchema),
  RoutineController.update
);
routineRouter.patch(
  "/:id/progress",
  authenticate,
  authorize("MEMBER", "TRAINER"),
  validate(progressSchema),
  RoutineController.updateProgress
);
routineRouter.delete(
  "/:id",
  authenticate,
  authorize("TRAINER"),
  RoutineController.delete
);