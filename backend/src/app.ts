/** @format */

import "dotenv/config";

import express from "express";
import db from "./Config/db.js";
import classes from "./routes/classe.routes.js";
import auth from "./routes/auth.routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", classes);
app.use("/api", auth);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
