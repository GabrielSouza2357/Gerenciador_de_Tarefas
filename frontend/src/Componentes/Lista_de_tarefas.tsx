import { Item_de_tarefa } from "./Itens_de_tarefas";
import type { Tarefa } from "../Tipos/Parâmetros";

type Propriedades_da_lista = {
  tarefas: Tarefa[];
  removendo_tarefa: (id: string) => Promise<void>;
  alternando_tarefa: (tarefa: Tarefa) => Promise<void>;
};

export function Lista_de_tarefas({
  tarefas,
  removendo_tarefa,
  alternando_tarefa,
}: Propriedades_da_lista) {
  if (tarefas.length === 0) {
    return <p className="mensagem_de_estado">Lista vazia.</p>;
  }

  return (
    <ul className="lista_de_tarefas">
      {tarefas.map((tarefa) => (
        <Item_de_tarefa
          key={tarefa.id}
          tarefa={tarefa}
          removendo_tarefa={removendo_tarefa}
          alternando_tarefa={alternando_tarefa}
        />
      ))}
    </ul>
  );
}