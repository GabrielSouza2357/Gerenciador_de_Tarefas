import { randomUUID } from "node:crypto";
import type { Tarefa } from "../Tipos/Parâmetros.js";

class Repositorio {
  private readonly tarefas = new Map<string, Tarefa>();

  findAll(): Tarefa[] {
    return Array.from(this.tarefas.values()).sort((a, b) =>
      a.criada_em.localeCompare(b.criada_em),
    );
  }

  criar(titulo: string): Tarefa {
    const tarefa: Tarefa = {
      id: randomUUID(),
      titulo,
      concluida: false,
      criada_em: new Date().toISOString(),
      concluida_em: null,
    };

    this.tarefas.set(tarefa.id, tarefa);
    return tarefa;
  }

  concluir(id: string, concluida: boolean): Tarefa | null {
    const tarefa = this.tarefas.get(id);

    if (!tarefa) {
      return null;
    }

    const atualizar_tarefa: Tarefa = {
      ...tarefa,
      concluida,
      concluida_em: concluida ? new Date().toISOString() : null,
    };

    this.tarefas.set(id, atualizar_tarefa);
    return atualizar_tarefa;
  }

  remover(id: string): boolean {
    return this.tarefas.delete(id);
  }
}

// Instancia única mantém as tarefas em memória enquanto a API estiver ativa.
export const Repositorio_de_tarefas = new Repositorio();