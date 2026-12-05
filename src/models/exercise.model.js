import { prisma } from "../providers/prisma.provider.js";

export class ExerciseModel {
  static async getAll() {
    return await prisma.exercise.findMany({
      orderBy: { name: "asc" },
    });
  }

  static async create(name) {
    return await prisma.exercise.create({
      data: { name },
    });
  }

  static async delete(id) {
    return await prisma.exercise.delete({
      where: { id: Number(id) },
    });
  }
}