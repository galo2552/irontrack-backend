import { AuthModel } from "../models/auth.model.js";

export class AuthController {
  static async login(req, res) {
    const { username, password } = req.body;
    const result = await AuthModel.login(username, password);

    if (!result) {
      return res.status(401).json({ message: "Usuario o contraseña incorrectos" });
    }

    res.status(200).json(result);
  }

  static async register(req, res) {
    const newUser = await AuthModel.register(req.body);
    res.status(201).json(newUser);
  }

  static async profile(req, res) {
    res.status(200).json(req.user);
  }
}