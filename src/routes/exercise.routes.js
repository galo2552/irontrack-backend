import { Router } from "express";
import { ExerciseController } from "../controllers/exercise.controller.js";
import { authenticate } from "../middlewares/authenticate.js";
import { authorize } from "../middlewares/authorize.js";
import { validate } from "../middlewares/validate.js";
import { exerciseSchema } from "../dtos/exercise.dto.js";

export const exerciseRouter = Router();

exerciseRouter.get("/", authenticate, ExerciseController.getAll);
exerciseRouter.post(
  "/",
  authenticate,
  authorize("TRAINER"),
  validate(exerciseSchema),
  ExerciseController.create
);
exerciseRouter.delete(
  "/:id",
  authenticate,
  authorize("TRAINER"),
  ExerciseController.delete
);