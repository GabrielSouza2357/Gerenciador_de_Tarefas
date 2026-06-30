import { Plus } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";

type Propriedades_do_formulario = {
  submetendo: boolean;
  criando_tarefa: (titulo: string) => Promise<boolean>;
};

export function Formulario_de_tarefas({ submetendo, criando_tarefa }: Propriedades_do_formulario) {
  const [titulo, inserir_titulo] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const titulo_abreviado = titulo.trim();

    if (!titulo_abreviado) {
      return;
    }

    const foi_criada = await criando_tarefa(titulo_abreviado);

    if (foi_criada) {
      inserir_titulo("");
    }
  };

  return (
    <form className="formulario_de_tarefas" onSubmit={handleSubmit}>
      <label className="estilo_oculto" htmlFor="task-title">
        Nova tarefa
      </label>
      <input
        id="task-title"
        maxLength={120}
        placeholder="Nova tarefa"
        value={titulo}
        onChange={(event) => inserir_titulo(event.target.value)}
      />
      <button disabled={submetendo || titulo.trim().length === 0} type="submit">
        <Plus aria-hidden="true" size={18} />
        <span>Adicionar</span>
      </button>
    </form>
  );
}