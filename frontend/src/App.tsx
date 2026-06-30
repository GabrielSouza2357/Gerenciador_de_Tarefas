import { useEffect, useMemo, useState } from "react";
import { api_tarefa } from "./api/Tarefa";
import { Formulario_de_tarefas } from "./Componentes/Formulário_de_tarefas";
import { Lista_de_tarefas } from "./Componentes/Lista_de_tarefas";
import type { Tarefa } from "./Tipos/Parâmetros";
import "./App.css";

function App() {
  const [tarefas, inserir_tarefa] = useState<Tarefa[]>([]);
  const [erro, inserir_erro] = useState<string | null>(null);
  const [carregando, inserir_carregamento] = useState(true);
  const [submetendo, inserir_submessao] = useState(false);

  const numero_de_tarefas = useMemo(() => {
    const concluida = tarefas.filter((tarefa) => tarefa.concluida).length;

    return {
      completed: concluida,
      pending: tarefas.length - concluida,
    };
  }, [tarefas]);

  useEffect(() => {
    const carregar_tarefas = async () => {
      try {
        const tarefas_carregadas = await api_tarefa.lista();
        inserir_tarefa(tarefas_carregadas);
      } catch (carregar_erro) {
        inserir_erro(
          carregar_erro instanceof Error
            ? carregar_erro.message
            : "Não foi possível carregar as tarefas.",
        );
      } finally {
        inserir_carregamento(false);
      }
    };

    void carregar_tarefas();
  }, []);

  const criar_tarefa = async (titulo: string) => {
    inserir_erro(null);
    inserir_submessao(true);

    try {
      const tarefa_criada = await api_tarefa.criar(titulo);
      inserir_tarefa((tarefas_atuais) => [...tarefas_atuais, tarefa_criada]);
      return true;
    } catch (criar_erro) {
      inserir_erro(
        criar_erro instanceof Error
          ? criar_erro.message
          : "Não foi possível criar a tarefa.",
      );
      return false;
    } finally {
      inserir_submessao(false);
    }
  };

  const alternar_tarefa = async (tarefa: Tarefa) => {
    inserir_erro(null);

    try {
      const tarefa_atualizada = await api_tarefa.atualizar(
        tarefa.id,
        !tarefa.concluida,
      );
      inserir_tarefa((tarefas_atuais) =>
        tarefas_atuais.map((tarefa_atual) =>
          tarefa_atual.id === tarefa_atualizada.id ? tarefa_atualizada : tarefa_atual,
        ),
      );
    } catch (atualizar_erro) {
      inserir_erro(
        atualizar_erro instanceof Error
          ? atualizar_erro.message
          : "Não foi possível atualizar a tarefa.",
      );
    }
  };

  const remover_tarefa = async (id: string) => {
    inserir_erro(null);

    try {
      await api_tarefa.remover(id);
      inserir_tarefa((tarefas_atuais) =>
        tarefas_atuais.filter((tarefa) => tarefa.id !== id),
      );
    } catch (remover_erro) {
      inserir_erro(
        remover_erro instanceof Error
          ? remover_erro.message
          : "Não foi possível excluir a tarefa.",
      );
    }
  };

  return (
    <main className="estrutura_da_pagina">
      <section aria-labelledby="app-title" className="painel_de_tarefas">
        <header className="cabecalho_do_painel">
          <div>
            <p className="sobrancelha"></p>
            <h1 id="app-title">Gerenciador de tarefas</h1>
          </div>

          <div aria-label="Resumo das tarefas" className="estatisticas_de_tarefas">
            <span>
              <strong>{numero_de_tarefas.pending}</strong> pendentes
            </span>
            <span>
              <strong>{numero_de_tarefas.completed}</strong> concluídas
            </span>
          </div>
        </header>

        <Formulario_de_tarefas submetendo={submetendo} criando_tarefa={criar_tarefa} />

        {erro ? (
          <p className="mensagem_de_erro" role="alert">
            {erro}
          </p>
        ) : null}

        {carregando ? (
          <p className="mensagem_de_estado">Carregando...</p>
        ) : (
          <Lista_de_tarefas
            tarefas={tarefas}
            removendo_tarefa={remover_tarefa}
            alternando_tarefa={alternar_tarefa}
          />
        )}
      </section>
    </main>
  );
}

export default App;