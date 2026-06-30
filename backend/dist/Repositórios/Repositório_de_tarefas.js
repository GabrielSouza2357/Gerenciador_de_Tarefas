import { randomUUID } from "node:crypto";
class Repositorio {
    tarefas = new Map();
    findAll() {
        return Array.from(this.tarefas.values()).sort((a, b) => a.criada_em.localeCompare(b.criada_em));
    }
    criar(titulo) {
        const tarefa = {
            id: randomUUID(),
            titulo,
            concluida: false,
            criada_em: new Date().toISOString(),
            concluida_em: null,
        };
        this.tarefas.set(tarefa.id, tarefa);
        return tarefa;
    }
    concluir(id, concluida) {
        const tarefa = this.tarefas.get(id);
        if (!tarefa) {
            return null;
        }
        const atualizar_tarefa = {
            ...tarefa,
            concluida,
            concluida_em: concluida ? new Date().toISOString() : null,
        };
        this.tarefas.set(id, atualizar_tarefa);
        return atualizar_tarefa;
    }
    remover(id) {
        return this.tarefas.delete(id);
    }
}
// Instancia única mantém as tarefas em memória enquanto a API estiver ativa.
export const Repositorio_de_tarefas = new Repositorio();
