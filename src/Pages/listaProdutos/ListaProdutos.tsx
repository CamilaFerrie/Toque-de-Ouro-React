import { useEffect, useState } from 'react';
import './ListaProdutos.css'
import { useSearchParams } from 'react-router-dom';
import produtoService from '../../services/produtoService';
import type { Produto } from '../../types/Produto';
import Card from '../../components/card/Card';

function ListaProdutos() {
    const [produtos, setProdutos] = useState<Produto[]>([]);
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [parametros] = useSearchParams();
    const busca = (parametros.get('q') ?? '').toLocaleLowerCase('pt-BR');
    const categoria = Number(parametros.get('categoria'));

    useEffect(() => {
        // Promise.call
        produtoService.listar()
            .then(lista => { setProdutos(lista), console.log(lista) })
            .catch(() => setErro("Não foi possível carregar os produtos!"))
            .finally(() => setCarregando(false))
    }, [])

    const visíveis = produtos.filter(produto =>
        produto.ativo &&
        (!categoria || produto.categoriaIds.includes(categoria)) &&
        (!busca || `${produto.nome} ${produto.descricaoCurta}`.toLocaleLowerCase('pt-BR').includes(busca))
    )
    return (
        <>
            <main>
                <section>
                    <div className="catalogo">
                        <h2>Nosso Catálogo</h2>
                        <div className="divisor-dourado">
                            <svg width="17" height="23" viewBox="0 0 17 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16.5922 13.8271C14.2112 20.0818 8.50704 16.2979 8.50704 16.2979C6.75692 20.0406 3.86597 22.4474 0.52993 22.4611C-0.165799 22.4611 -0.187405 21.3447 0.52993 21.3447C3.31284 21.3309 5.73709 19.3909 7.32301 16.307C5.54695 17.0345 2.19795 17.5836 0.339793 12.546C5.05001 10.4916 7.21497 13.0584 8.04466 14.6278C8.47247 13.5114 8.77928 12.2989 8.97806 10.9812C8.97806 10.9812 2.94121 11.9832 2.51773 6.49262C7.66439 4.30096 9.11202 10.002 9.11202 10.002C9.18116 9.23791 9.25463 7.59531 9.25463 7.55871C9.25463 7.55871 4.66109 4.18657 7.60821 0C12.9925 1.96746 10.2615 7.4306 10.2615 7.4306C10.2831 7.5038 10.2831 8.51956 10.2615 8.95881C10.2615 8.95881 12.2147 4.88662 16.1557 6.3279C15.9742 12.4591 10.0238 11.1962 10.0238 11.1962C9.83368 12.4499 9.53983 13.6395 9.15956 14.7422C9.15956 14.7422 12.7462 10.5419 16.5922 13.8271Z" fill="#E5C271" />
                            </svg>
                        </div>
                        <p>
                            Peças únicas feita a mão para transformar
                            seu cotidiano em momentos especiais.
                        </p>
                    </div>
                    {carregando && <p>Carregando produtos...</p>}
                    {!carregando && !erro && produtos.length === 0 &&
                        <p>Nenhum produto encontrado.</p>}

                    <div className='prod_cards'>
                        {visíveis.map(produto => {
                            return <Card
                                id={produto.id}
                                key={produto.id}
                                imgProduto={
                                  produto.imagem?.startsWith('http')
                                    ? produto.imagem
                                    : `http://localhost:3000${produto.imagem?.startsWith('/') ? '' : '/'}${produto.imagem || ''}`
                                }
                                nome={produto.nome}
                                descricao={produto.descricaoCurta}
                                valor={produto.preco}
                                quantidadeAvaliacoes={10}
                                nota={9.5}
                            />
                        })}

                    </div>



                    {/* <div className="produtos">
                        <article className="produto">
                            <img src="../Imagens/pratos ceramica 1.png"
                                alt="Prato de Cerâmica Artesanal" />
                            <h2>Pratos de Cerâmica Artesanal</h2>
                            <p>Peças feitas à mão com acabamento delicado e tons naturais.</p>
                            <span className="preco">Preço: R$ 189,00</span>
                            <a href="" className="btn-pedido">Fazer pedido</a>
                        </article>
                    </div> */}
                </section>
            </main>
        </>
    )
}

export default ListaProdutos;