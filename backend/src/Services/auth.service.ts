/** @format */

import db from "../Config/db.js";
import type { RowDataPacket } from "mysql2";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export interface User extends RowDataPacket {
  id: number;
  name: string;
  email: string;
  password: string;
  telephone: string;
}

const Register = async (
  name: string,
  email: string,
  password: string,
  telephone: string,
): Promise<any> => {
  //verifier si l'email existe déjà dans la base de données

  const [ExistEmail] = await db.query<User[]>(
    "SELECT*FROM users WHERE email=?",
    [email],
  );

  if (ExistEmail.length > 0) {
    throw new Error("Email déja utilisé");
  }
  const sql: string =
    "INSERT INTO users(name,email,password,telephone) VALUES(?,?,?,?)";

  const hashPassword = await bcrypt.hash(password, 10);

  const [users] = await db.query(sql, [name, email, hashPassword, telephone]);

  return {
    success: true,
    message: "Utilisateur crée avec succès",
    users,
  };
};

const Login = async (email: string, password: string): Promise<any> => {
  const [ExistEmail] = await db.query<User[]>(
    "SELECT*FROM users WHERE email=?",
    [email],
  );

  if (ExistEmail.length === 0) {
    return { success: false, message: "Email introuvable" };
  }

  const user = ExistEmail[0] as User;

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return {
      success: false,
      message: "Mot de passe incorrect",
    };
  }

  const token = jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
    },
    "SECRET_KEY",
    {
      expiresIn: "1h",
    },
  );

  return {
    success: true,
    message: "Connexion réussie",
    token: token,
  };
};

export { Register, Login };
