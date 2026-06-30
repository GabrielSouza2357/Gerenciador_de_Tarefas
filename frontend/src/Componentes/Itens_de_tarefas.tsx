import { CheckCircle2, Circle, Trash2 } from "lucide-react";
import type { Tarefa } from "../Tipos/Parâmetros";

type Propriedades_do_item = {
  tarefa: Tarefa;
  removendo_tarefa: (id: string) => Promise<void>;
  alternando_tarefa: (tarefa: Tarefa) => Promise<void>;
};

export function Item_de_tarefa({
  tarefa,
  removendo_tarefa,
  alternando_tarefa,
}: Propriedades_do_item) {
  return (
    <li className={`itens_de_tarefas ${tarefa.concluida ? "itens_de_tarefas_concluidas" : ""}`}>
      <button
        aria-label={
          tarefa.concluida ? "Marcar como pendente" : "Marcar como concluída"
        }
        className="botao_de_icone botao_de_status"
        onClick={() => alternando_tarefa(tarefa)}
        title={tarefa.concluida ? "Marcar como pendente" : "Marcar como concluída"}
        type="button"
      >
        {tarefa.concluida ? (
          <CheckCircle2 aria-hidden="true" size={22} />
        ) : (
          <Circle aria-hidden="true" size={22} />
        )}
      </button>

      <span className="titulo_da_tarefa">{tarefa.titulo}</span>

      <button
        aria-label="Excluir tarefa"
        className="botao_de_icone botao_de_exclusao"
        onClick={() => removendo_tarefa(tarefa.id)}
        title="Excluir tarefa"
        type="button"
      >
        <Trash2 aria-hidden="true" size={20} />
      </button>
    </li>
  );
}