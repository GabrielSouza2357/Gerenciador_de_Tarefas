import type { Request, Response } from "express";
import { Repositorio_de_tarefas } from "../Repositórios/Repositório_de_tarefas.js";

const Titulo_validado = (titulo: unknown): titulo is string =>
  typeof titulo === "string" && titulo.trim().length > 0;

export const lista_de_tarefas = (_request: Request, response: Response) => {
  return response.json(Repositorio_de_tarefas.findAll());
};

export const criar_tarefa = (request: Request, response: Response) => {
  const { titulo } = request.body as { titulo?: unknown };

  if (!Titulo_validado(titulo)) {
    return response.status(400).json({ message: "Informe um título válido." });
  }

  const tarefa = Repositorio_de_tarefas.criar(titulo.trim());
  return response.status(201).json(tarefa);
};

type Parametros = {
  id: string;
};

export const concluir_tarefa = (
  request: Request<Parametros>,
  response: Response,
) => {
  const { concluida } = request.body as { concluida?: unknown };

  if (typeof concluida !== "boolean") {
    return response
      .status(400)
      .json({ message: "Informe o campo concluída como booleano." });
  }

  const tarefa = Repositorio_de_tarefas.concluir(request.params.id, concluida);

  if (!tarefa) {
    return response.status(404).json({ message: "Tarefa não encontrada." });
  }

  return response.json(tarefa);
};

export const remover_tarefa = (
  request: Request<Parametros>,
  response: Response,
) => {
  const tarefa = Repositorio_de_tarefas.remover(request.params.id);

  if (!tarefa) {
    return response.status(404).json({ message: "Tarefa não encontrada." });
  }

  return response.status(204).send();
};