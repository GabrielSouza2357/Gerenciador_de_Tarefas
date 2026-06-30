import type { Tarefa } from "../Tipos/Parâmetros";

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "";
const TAREFAS_URL = `${API_BASE_URL}/api`;

type Erro_Api = {
  message?: string;
};

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);

  if (init?.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(url, { ...init, headers });

  if (!response.ok) {
    let message = "Não foi possível concluir a operação.";

    try {
      const data = (await response.json()) as Erro_Api;
      message = data.message ?? message;
    } catch {
      // Mantém a mensagem padrão quando a API não retorna JSON.
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const api_tarefa = {
  lista: () => request<Tarefa[]>(TAREFAS_URL),
  criar: (titulo: string) =>
    request<Tarefa>(TAREFAS_URL, {
      method: "POST",
      body: JSON.stringify({ titulo }),
    }),
  atualizar: (id: string, concluida: boolean) =>
    request<Tarefa>(`${TAREFAS_URL}/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ concluida }),
    }),
  remover: (id: string) =>
    request<void>(`${TAREFAS_URL}/${id}`, {
      method: "DELETE",
    }),
};