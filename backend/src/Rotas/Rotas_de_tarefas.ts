import { Router } from "express";
import {
  criar_tarefa,
  remover_tarefa,
  lista_de_tarefas,
  concluir_tarefa,
} from "../Controles/Controlador_de_tarefas.js";

export const rotas_de_tarefas = Router();

rotas_de_tarefas.get("/", lista_de_tarefas);
rotas_de_tarefas.post("/", criar_tarefa);
rotas_de_tarefas.patch("/:id", concluir_tarefa);
rotas_de_tarefas.delete("/:id", remover_tarefa);