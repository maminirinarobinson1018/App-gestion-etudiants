/** @format */

import express from "express";
import { LoginUser, RegisterUser } from "../Controller/auth.controller.js";

const router = express.Router();

router.post("/register", RegisterUser);
router.post("/login", LoginUser);

export default router;
