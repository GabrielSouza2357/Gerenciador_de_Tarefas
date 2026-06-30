import { Repositorio_de_tarefas } from "../Repositórios/Repositório_de_tarefas.js";
const Titulo_validado = (titulo) => typeof titulo === "string" && titulo.trim().length > 0;
export const lista_de_tarefas = (_request, response) => {
    return response.json(Repositorio_de_tarefas.findAll());
};
export const criar_tarefa = (request, response) => {
    const { titulo } = request.body;
    if (!Titulo_validado(titulo)) {
        return response.status(400).json({ message: "Informe um título válido." });
    }
    const tarefa = Repositorio_de_tarefas.criar(titulo.trim());
    return response.status(201).json(tarefa);
};
export const concluir_tarefa = (request, response) => {
    const { concluida } = request.body;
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
export const remover_tarefa = (request, response) => {
    const tarefa = Repositorio_de_tarefas.remover(request.params.id);
    if (!tarefa) {
        return response.status(404).json({ message: "Tarefa não encontrada." });
    }
    return response.status(204).send();
};
