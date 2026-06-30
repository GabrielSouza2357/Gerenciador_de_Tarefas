export type Tarefa = {
  id: string;
  titulo: string;
  concluida: boolean;
  criada_em: string;
  concluida_em: string | null;
};