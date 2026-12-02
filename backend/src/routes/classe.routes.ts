/** @format */

import express from "express";
import { afficherClasses } from "../Controller/classes.controller.js";

const router = express.Router();

router.get("/classe", afficherClasses);

export default router;
