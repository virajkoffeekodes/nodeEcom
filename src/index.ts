import express, { type Express } from "express";
import rootRouters from "./routes";
import { PORT } from "./secrets";
import { PrismaClient } from "../prisma/generated/prisma";

const app: Express = express();

app.use(express.json());

app.use("/api", rootRouters);

export const prismaClient = new PrismaClient({
  log: ["query", "info", "warn", "error"],
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
