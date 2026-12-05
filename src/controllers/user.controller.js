import { UserModel } from "../models/user.model.js";
import { hashPassword } from "../utils/hash.js";

export class UserController {
  static async getAll(req, res) {
    const { role } = req.query;
    const users = await UserModel.getAll(role);
    res.status(200).json(users);
  }

  static async createMember(req, res) {
    const { name, username, password } = req.body;
    const hashedPassword = await hashPassword(password);

    const newMember = await UserModel.create({
      name,
      username,
      password: hashedPassword,
      role: "MEMBER",
    });

    res.status(201).json(newMember);
  }

  static async delete(req, res) {
    await UserModel.delete(req.params.id);
    res.status(200).json({ message: "Socio eliminado correctamente" });
  }
}