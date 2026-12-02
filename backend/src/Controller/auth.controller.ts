/** @format */
import type { Request, Response } from "express";
import { Login, Register } from "../Services/auth.service.js";
import type { User } from "../Services/auth.service.js";

const RegisterUser = async (req: Request, res: Response): Promise<any> => {
  try {
    const { name, email, password, telephone }: User = req.body;
    const resultat = await Register(name, email, password, telephone);
    return res.status(201).json({
      success: resultat.success,
      message: resultat.message,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};

const LoginUser = async (req: Request, res: Response): Promise<any> => {
  try {
    const { email, password } = req.body;
    const resultat = await Login(email, password);
    return res.status(200).json({
      success: resultat.success,
      message: resultat.message,
      token: resultat.token,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};

export { LoginUser, RegisterUser };
