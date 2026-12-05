import { prisma } from "../providers/prisma.provider.js";

export class RoutineModel {
  static async getByUser(userId, week) {
    return await prisma.routineExercise.findMany({
      where: {
        userId: Number(userId),
        ...(week ? { week: Number(week) } : {}),
      },
      include: {
        exercise: {
          select: { id: true, name: true },
        },
      },
      orderBy: [{ week: "asc" }, { id: "asc" }],
    });
  }

  static async getById(id) {
    return await prisma.routineExercise.findUnique({
      where: { id: Number(id) },
    });
  }

  static async createMany(items) {
    return await prisma.$transaction(
      items.map((item) =>
        prisma.routineExercise.create({
          data: item,
          include: { exercise: { select: { id: true, name: true } } },
        })
      )
    );
  }

  static async update(id, data) {
    return await prisma.routineExercise.update({
      where: { id: Number(id) },
      data,
      include: { exercise: { select: { id: true, name: true } } },
    });
  }

  static async delete(id) {
    return await prisma.routineExercise.delete({
      where: { id: Number(id) },
    });
  }

  static async getByUserWeekDay(userId, week, day) {
    return await prisma.routineExercise.findMany({
      where: {
        userId: Number(userId),
        week: Number(week),
        day,
      },
    });
  }
}