import type { Produto, ProdutoRequest } from '../types/Produto';
import { api } from './api'

const produtoService = {
    async buscar(id: number){
        const resposta = await api.get<Produto>(`produtos/${id}`);
        return resposta.data
    },
    async listar(){
        const resposta = await api.get<Produto[]>('produtos');
        return resposta.data
    },
    async cadastrar(dados: ProdutoRequest, arquivo: File){
        const formulario = new FormData();
        formulario.append('nome', dados.nome);
        formulario.append('descricaoCurta', dados.descricaoCurta);
        formulario.append('preco', String(dados.preco));
        formulario.append('ativo', String(dados.ativo));
        formulario.append('categoriaIds', JSON.stringify(dados.categoriaIds));
        formulario.append('Imagem', arquivo);
        const resposta = await api.post<Produto>('produtos', formulario);
        return resposta.data;
    },
    async atualizar(id: number, dados: ProdutoRequest){
        const resposta = await api.post<Produto>(`produtos/${id}`,dados);
        return resposta.data
    },
    async excluir(id: number){
        await api.delete(`produtos/${id}`)
    }
}

export default produtoService;