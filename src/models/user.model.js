import { prisma } from "../providers/prisma.provider.js";

export class UserModel {
  static async getAll(role) {
    return await prisma.user.findMany({
      where: role ? { role } : undefined,
      orderBy: { name: "asc" },
      select: {
        id: true,
        username: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });
  }

  static async getByUsername(username) {
    return await prisma.user.findUnique({
      where: { username },
    });
  }

  static async getById(id) {
    return await prisma.user.findUnique({
      where: { id: Number(id) },
      select: {
        id: true,
        username: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });
  }

  static async create(data) {
    return await prisma.user.create({
      data,
      select: {
        id: true,
        username: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });
  }

  static async delete(id) {
    return await prisma.user.delete({
      where: { id: Number(id) },
    });
  }
}