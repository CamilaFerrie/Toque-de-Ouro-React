export type Produto = {
  id: number;
  nome: string;
  descricaoCurta: string;
  descricaoLonga: string;
  preco: number;
  ativo: boolean;
  imagem: string;
  categoriaIds: number[];
};

export type ProdutoRequest = Omit<Produto, 'id'>;
