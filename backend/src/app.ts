import cors from "cors";
import express from "express";
import { erro } from "./Erros/Erro.js";
import { rotas_de_tarefas } from "./Rotas/Rotas_de_tarefas.js";

export const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ?? "http://localhost:7152",
  }),
);
app.use(express.json());

app.get("/", (_request, response) => {
  return response.json({ status: "ok" });
});

app.use("/api", rotas_de_tarefas);

app.use((_request, response) => {
  return response.status(404).json({ message: "Rota não encontrada." });
});

app.use(erro);