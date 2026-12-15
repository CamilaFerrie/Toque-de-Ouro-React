import type { Avaliacao, AvaliacaoRequest } from "../types/Avaliacao";
import { api } from "./api";

const avaliacaoService = {
  async listarPorProduto(produtoId: number) {
    const resposta = await api.get<Avaliacao[]>("avaliacoes", {
      params: { produtoId },
    });
    return resposta.data;
  },

  async criar(dados: AvaliacaoRequest) {
    const payload = {
      ...dados,
      criadoEm: dados.criadoEm ?? new Date().toISOString(),
    };
    const resposta = await api.post<Avaliacao>("avaliacoes", payload);
    return resposta.data;
  },
};

export default avaliacaoService;
