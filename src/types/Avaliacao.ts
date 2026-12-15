export type Avaliacao = {
  id: number;
  produtoId: number;
  userId: number;
  nomeAutor: string;
  nota: number;
  comentario: string;
  criadoEm: string;
};

export type AvaliacaoRequest = {
  produtoId: number;
  userId: number;
  nomeAutor: string;
  nota: number;
  comentario: string;
  criadoEm?: string;
};
