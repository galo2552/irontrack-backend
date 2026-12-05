import { ExerciseModel } from "../models/exercise.model.js";

export class ExerciseController {
  static async getAll(req, res) {
    const exercises = await ExerciseModel.getAll();
    res.status(200).json(exercises);
  }

  static async create(req, res) {
    const exercise = await ExerciseModel.create(req.body.name);
    res.status(201).json(exercise);
  }

  static async delete(req, res) {
    await ExerciseModel.delete(req.params.id);
    res.status(200).json({ message: "Ejercicio eliminado del catálogo" });
  }
}