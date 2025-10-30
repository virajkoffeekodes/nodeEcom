import { Router } from "express";
import authRouters from "./authRouters";

const rootRouters = Router();

rootRouters.use("/auth", authRouters);

export default rootRouters;
