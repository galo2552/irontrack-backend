import { RoutineModel } from "../models/routine.model.js";

export class RoutineController {
  static async getByUser(req, res) {
    const targetUserId = Number(req.params.userId);
    const { week } = req.query;

    // Un socio solo puede consultar su propia rutina; el entrenador puede ver cualquiera
    if (req.user.role === "MEMBER" && req.user.id !== targetUserId) {
      return res
        .status(403)
        .json({ message: "No podés ver la rutina de otro socio" });
    }

    const routines = await RoutineModel.getByUser(targetUserId, week);
    res.status(200).json(routines);
  }

  static async create(req, res) {
    const {
      userId,
      exerciseId,
      day,
      sets,
      reps,
      weight,
      assignMode,
      week,
      autoProgress,
      progReps,
      progWeight,
      progWeightType,
    } = req.body;

    const itemsToCreate = [];

    if (assignMode === "single") {
      itemsToCreate.push({
        userId,
        exerciseId,
        week,
        day,
        sets,
        reps,
        weight,
      });
    } else {
      [1, 2, 3, 4].forEach((w, index) => {
        const calcReps = autoProgress ? reps + progReps * index : reps;

        let calcWeight = weight;
        if (autoProgress && progWeight > 0) {
          if (progWeightType === "kg") {
            calcWeight = weight + progWeight * index;
          } else if (progWeightType === "%") {
            const exactWeight = weight + weight * (progWeight / 100) * index;
            calcWeight = Math.round(exactWeight * 2) / 2;
          }
        }

        itemsToCreate.push({
          userId,
          exerciseId,
          week: w,
          day,
          sets,
          reps: calcReps,
          weight: calcWeight,
        });
      });
    }

    const created = await RoutineModel.createMany(itemsToCreate);
    res.status(201).json(created);
  }

  static async duplicateDay(req, res) {
    const { userId, week, fromDay, toDay } = req.body;

    if (fromDay === toDay) {
      return res
        .status(400)
        .json({ message: "El día origen y destino no pueden ser el mismo" });
    }

    const sourceExercises = await RoutineModel.getByUserWeekDay(
      userId,
      week,
      fromDay
    );

    if (sourceExercises.length === 0) {
      return res
        .status(404)
        .json({ message: `No hay ejercicios cargados el ${fromDay}` });
    }

    const copies = sourceExercises.map((ex) => ({
      userId: ex.userId,
      exerciseId: ex.exerciseId,
      week: ex.week,
      day: toDay,
      sets: ex.sets,
      reps: ex.reps,
      weight: ex.weight,
    }));

    const created = await RoutineModel.createMany(copies);
    res.status(201).json(created);
  }

  static async update(req, res) {
    const updated = await RoutineModel.update(req.params.id, req.body);
    res.status(200).json(updated);
  }

  static async updateProgress(req, res) {
    const routine = await RoutineModel.getById(req.params.id);

    if (!routine) {
      return res.status(404).json({ message: "Ejercicio de rutina no encontrado" });
    }

    if (req.user.role === "MEMBER" && routine.userId !== req.user.id) {
      return res
        .status(403)
        .json({ message: "No podés modificar la rutina de otro socio" });
    }

    const updated = await RoutineModel.update(req.params.id, req.body);
    res.status(200).json(updated);
  }

  static async delete(req, res) {
    await RoutineModel.delete(req.params.id);
    res.status(200).json({ message: "Ejercicio eliminado de la rutina" });
  }
}