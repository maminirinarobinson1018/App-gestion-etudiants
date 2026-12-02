/** @format */

import mysql from "mysql2/promise";

interface DBConfig {
  host: string;
  user: string;
  password: string;
  database: string;
  port: number;
}

const dbConfig: DBConfig = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "Etudiant",
  port: Number(process.env.DB_PORT) || 3306,
};

const pool = mysql.createPool(dbConfig);

export default pool;
