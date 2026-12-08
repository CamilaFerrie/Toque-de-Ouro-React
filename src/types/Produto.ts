export type Produto = {
    nome: string;
    id: number;
    number: string;
    descricaoCurta: string;
    descricaoLonga: string;
    preco: number;
    ativo: boolean;
    imagem: string;
    categoriaIds: number []
}

export type ProdutoRequest = Omit<Produto, 'id'>