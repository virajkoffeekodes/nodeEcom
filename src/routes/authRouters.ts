import { Router, type Request, type Response } from "express";
import { login, register } from "../controllers/auth";

const authRouters = Router();

authRouters.post("/login", login);

authRouters.post("/register", register);

export default authRouters;
