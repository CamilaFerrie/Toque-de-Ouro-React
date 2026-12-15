import './AdmProdutos.css'
import ModalButton from '../../components/modalButton/ModalButton';
import { useEffect, useState, type FormEvent } from 'react';
import type { Produto, ProdutoRequest } from '../../types/Produto';
import type { Categoria } from '../../types/Categoria';
import categoriaService from '../../services/categoriaService'; 
import produtoService from '../../services/produtoService';

const formularioVazio: ProdutoRequest = {
    nome: '',
    descricaoCurta: '',
    descricaoLonga: '',
    ativo: true,
    imagem: '',
    categoriaIds: [],
    preco: 0
}

function AdmProdutos() {
    const [produtos, setProdutos] = useState<Produto[]>([]);
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [formulario, setFormulario] = useState<ProdutoRequest>(formularioVazio);
    const [arquivo, setArquivo] = useState<File | null>(null);
    const [editandoId, setEditandoId] = useState<number | null>(null);
    const [excluindo, setExcluindo] = useState<Produto | null>(null);
    const [alterandoAtivo, setAlterandoAtivo] = useState<Produto | null>(null);
    const [atualizandoAtivo, setAtualizandoAtivo] = useState(false);
    const [erroAtivo, setErroAtivo] = useState("");
    const [mensagemAtivo, setMensagemAtivo] = useState("");
    const [erro, setErro] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [salvando, setSalvando] = useState(false);

    useEffect(() => {
        if(!sessionStorage.getItem('token')) return;
        Promise.all([produtoService.listar(), categoriaService.listar()])
        .then(([lista, categoriasAPI]) => {
            setProdutos(lista);
            setCategorias(categoriasAPI);
        })
        .catch(() => setErro("Não foi possível carregar os dados."))
    }, []);

    function alterarCategoria(id: number){
        setFormulario(atual => ({
            ...atual,
            categoriaIds: atual.categoriaIds.includes(id)
            ? atual.categoriaIds.filter(valor => valor !== id) 
            : [...atual.categoriaIds, id]
        }))
    }

    function limpararFormulario(){
        setFormulario(formularioVazio);
        setArquivo(null);
        setEditandoId(null);
        const campoArquivo = document.getElementById('img') as HTMLInputElement;
        if(campoArquivo) campoArquivo.value = '';
    }

    async function salvar(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault();
        setErro("");
        setMensagem("");

        if (formulario.categoriaIds.length === 0) {
            setErro("Selecione ao menos uma categoria.");
            return;
        }
        setSalvando(true);

        try{
            const dados = {
                ...formulario, nome: formulario.nome.trim(), 
                descricaoCurta: formulario.descricaoCurta.trim(),
                descricaoLonga: formulario?.descricaoLonga.trim(),
                imagem: formulario.imagem.trim(), 
            };
            if(editandoId === null){
                if(!arquivo) {
                    setErro("Selecione uma imagem para cadastrar o produto.");
                    return;
                }
                const novo = await produtoService.cadastrar(dados, arquivo);
                setProdutos(anteriores => [...anteriores, novo]);
                setMensagem('ProdutoCadastrado');
            }
            limpararFormulario();    
        }catch{
            setErro("Não foi possível salvar o produto!");
        }finally{
            setSalvando(false);
        }
    }

    async function excluir() {
        if(!excluindo) return;
        try{
            await produtoService.excluir(excluindo.id);
            setProdutos(anteriores => anteriores.filter(item => item.id !== excluindo.id))
            if (editandoId === excluindo.id) limpararFormulario();
            setMensagem("Produto excluído.");
            setErro(""); 
        }catch{
            setErro("Não foi possível excluir o produto.");
        }finally{
            setExcluindo(null);
        }       
    }

    async function confirmarAlteracaoAtivo() {
        if(!alterandoAtivo || atualizandoAtivo) return;
        const {id, ...dados} = alterandoAtivo;
        setAtualizandoAtivo(true);
        setErroAtivo("");
        setMensagemAtivo("");
        try{
            const atualizado = await produtoService.atualizar(id, {...dados, ativo:!dados.ativo});
            setProdutos(anteriores => anteriores.map(item => item.id === id ? atualizado : item));
            setMensagemAtivo(`Produto ${atualizado.ativo ? 'ativado' : 'desativado'}`);
        }catch{
            setErroAtivo("Não foi possível alterar o status do produto.");   
        }finally{
            setAtualizandoAtivo(false);
            setAlterandoAtivo(null);
        }    
    }

    return (
        <>
            <main>
                <section className="cadastro">


                    <div className="cad_container">
                        <div className="box_h2">
                            <h2>CADASTRO DE PRODUTOS</h2>
                            <div className="linha">
                                <hr />
                                <svg width="17" height="23" viewBox="0 0 17 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M16.5922 13.8271C14.2112 20.0818 8.50704 16.2979 8.50704 16.2979C6.75692 20.0406 3.86597 22.4474 0.52993 22.4611C-0.165799 22.4611 -0.187405 21.3447 0.52993 21.3447C3.31284 21.3309 5.73709 19.3909 7.32301 16.307C5.54695 17.0345 2.19795 17.5836 0.339793 12.546C5.05001 10.4916 7.21497 13.0584 8.04466 14.6278C8.47247 13.5114 8.77928 12.2989 8.97806 10.9812C8.97806 10.9812 2.94121 11.9832 2.51773 6.49262C7.66439 4.30096 9.11202 10.002 9.11202 10.002C9.18116 9.23791 9.25463 7.59531 9.25463 7.55871C9.25463 7.55871 4.66109 4.18657 7.60821 0C12.9925 1.96746 10.2615 7.4306 10.2615 7.4306C10.2831 7.5038 10.2831 8.51956 10.2615 8.95881C10.2615 8.95881 12.2147 4.88662 16.1557 6.3279C15.9742 12.4591 10.0238 11.1962 10.0238 11.1962C9.83368 12.4499 9.53983 13.6395 9.15956 14.7422C9.15956 14.7422 12.7462 10.5419 16.5922 13.8271Z" fill="#E5C271" />
                                </svg>
                                <hr />
                            </div>
                        </div>
                    </div>


                    <form onSubmit={salvar}>
                        <div className="inputs_forms">
                            <div className="form_coluna1">
                                <div className="linha_form lf_coluna">
                                    <label htmlFor="adm-nome">NOME</label>
                                    <input
                                     id="adm-nome"
                                     className="input_adm"
                                     placeholder="Ex: Nome do Produto"
                                     type="text"
                                     value={formulario.nome}
                                     onChange={evento => setFormulario({...formulario, nome: evento.target.value})}
                                     required
                                    />
                                </div>
                                <div className="linha_form lf_coluna">
                                    <label htmlFor="adm-preco">PREÇO</label>
                                    <input
                                     id="adm-preco"
                                     className="input_adm"
                                     placeholder="Ex: 189"
                                     type="number"
                                     min="0"
                                     step="0.01"
                                     value={formulario.preco === 0 ? '' : formulario.preco}
                                     onChange={evento => {
                                        const raw = evento.target.value;
                                        setFormulario({
                                          ...formulario,
                                          preco: raw === '' ? 0 : Number(raw)
                                        });
                                     }}
                                     required
                                    />
                                </div>
                            </div>


                            <div className="linha_form lf_linha juncao">
                                <div className="input_cat lf_coluna">
                                    <label htmlFor="categorias">CATEGORIAS</label>
                                    {categorias.map(categoria => 
                                    <label key={categoria.id}>
                                        <input
                                            type="checkbox"
                                            checked={formulario.categoriaIds.includes(categoria.id)}
                                            onChange={() => alterarCategoria(categoria.id)}>
                                        </input>
                                        {categoria.nome}
                                    </label>
                                    )}

                                </div>
                                <div className="inputs_img">
                                    <label htmlFor="imagem">
                                        <svg width="50px" height="100px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g id="Interface / Download">
                                                <path id="Vector" d="M6 21H18M12 3V17M12 17L17 12M12 17L7 12" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                            </g>
                                        </svg>
                                    </label>
                                    <input
                                     className='input_adm'
                                     type="file"
                                     name="imagem"
                                     id="imagem"
                                     accept="image/*" 
                                     onChange={evento => setArquivo(evento.target.files?.[0] ?? null)} 
                                    />
                                </div>
                            </div>


                            <div className="linha_form lf_linha">
                                <div className="input_cat lf_coluna">
                                    <label htmlFor="">DESCRIÇÃO CURTA</label>
                                    <textarea 
                                     placeholder="Ex: Cerâmica premium, design sofisticado e acabamento delicado com detalhes exclusivos"
                                     id=""
                                     name=""
                                     value={formulario.descricaoCurta}
                                     onChange={evento => setFormulario({...formulario, descricaoCurta: evento.target.value})}
                                     rows={2}
                                     required
                                    />
                                </div>
                            </div>
                            
                             

                            <div className="linha_form lf_linha">
                                <div className="input_cat lf_coluna">
                                    <label htmlFor="descricao_longa">DESCRIÇÃO LONGA</label>
                                    <textarea
                                     id=""
                                     rows={7} 
                                     placeholder="Ex: Descubra a beleza da cerâmica sofisticada, onde cada peça é cuidadosamente desenvolvida para unir arte, delicadeza e funcionalidade. Com design exclusivo, acabamento refinado e atenção especial aos detalhes, nossos produtos transformam momentos simples em experiências especiais. Inspiradas na elegância e na estética contemporânea, as peças combinam qualidade, personalidade e charme, trazendo sofisticação para sua casa e tornando cada ambiente ainda mais acolhedor e elegante"
                                     value={formulario.descricaoLonga}
                                     onChange={evento => setFormulario({...formulario, descricaoLonga: evento.target.value})}
                                     required
                                    />
                                </div>
                            </div>
                        </div>
                        {erro && <p role="alert">{erro}</p>}
                        {mensagem && <p role="status">{mensagem}</p>}
                        <button className="adm_botao_salvar" type="submit" disabled={salvando}>
                            {salvando ? "Salvando..." : "Salvar produto"}
                        </button>
                    </form>


                </section>


                <section className="lista_produtos">
                    <div className="container lista_container">
                        <div className="box_lista">
                            <h2>LISTA DE PRODUTOS</h2>
                        </div>
                        <div className="linha2">
                            <hr />
                            <svg width="17" height="23" viewBox="0 0 17 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16.5922 13.8271C14.2112 20.0818 8.50704 16.2979 8.50704 16.2979C6.75692 20.0406 3.86597 22.4474 0.52993 22.4611C-0.165799 22.4611 -0.187405 21.3447 0.52993 21.3447C3.31284 21.3309 5.73709 19.3909 7.32301 16.307C5.54695 17.0345 2.19795 17.5836 0.339793 12.546C5.05001 10.4916 7.21497 13.0584 8.04466 14.6278C8.47247 13.5114 8.77928 12.2989 8.97806 10.9812C8.97806 10.9812 2.94121 11.9832 2.51773 6.49262C7.66439 4.30096 9.11202 10.002 9.11202 10.002C9.18116 9.23791 9.25463 7.59531 9.25463 7.55871C9.25463 7.55871 4.66109 4.18657 7.60821 0C12.9925 1.96746 10.2615 7.4306 10.2615 7.4306C10.2831 7.5038 10.2831 8.51956 10.2615 8.95881C10.2615 8.95881 12.2147 4.88662 16.1557 6.3279C15.9742 12.4591 10.0238 11.1962 10.0238 11.1962C9.83368 12.4499 9.53983 13.6395 9.15956 14.7422C9.15956 14.7422 12.7462 10.5419 16.5922 13.8271Z" fill="#E5C271" />
                            </svg>
                            <hr/>
                        </div>
                        {erroAtivo && <p role="alert">{erroAtivo}</p>}
                        {mensagemAtivo && <p role="status">{mensagemAtivo}</p>}
                        <table>
                            <thead>
                                <tr>
                                    <th>NOME</th>
                                    <th>CATEGORIAS</th>
                                    <th>DESCRIÇÃO</th>
                                    <th>DELETAR</th>
                                </tr>
                            </thead>
                            <tbody>
                                {produtos.map(produto => 
                                <tr key={produto.id}>
                                    <td data-cell="NOME">{produto.nome}</td>
                                    <td data-cell="CATEGORIAS">{produto.categoriaIds?.map(id => categorias.find(categoria => categoria.id === id)?.nome ?? id).join(', ')}</td>
                                    <td data-cell="DESCRIÇÃO">{produto.descricaoCurta}</td>
                                    <td data-cell="DELETAR">
                                        <div className="adm_acoes_produto">
                                            <button
                                              type="button"
                                              className="adm_botao_deletar"
                                              title="Excluir produto"
                                              onClick={() => setExcluindo(produto)}
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true">
                                                    <path d="M232.7 69.9C237.1 56.8 249.3 48 263.1 48L377 48C390.8 48 403 56.8 407.4 69.9L416 96L512 96C529.7 96 544 110.3 544 128C544 145.7 529.7 160 512 160L128 160C110.3 160 96 145.7 96 128C96 110.3 110.3 96 128 96L224 96L232.7 69.9zM128 208L512 208L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 208zM216 272C202.7 272 192 282.7 192 296L192 488C192 501.3 202.7 512 216 512C229.3 512 240 501.3 240 488L240 296C240 282.7 229.3 272 216 272zM320 272C306.7 272 296 282.7 296 296L296 488C296 501.3 306.7 512 320 512C333.3 512 344 501.3 344 488L344 296C344 282.7 333.3 272 320 272zM424 272C410.7 272 400 282.7 400 296L400 488C400 501.3 410.7 512 424 512C437.3 512 448 501.3 448 488L448 296C448 282.7 437.3 272 424 272z"/>
                                                </svg>
                                            </button>
                                            <div className="adm_ativo_wrap">
                                                <span className="adm_ativo_label">Ativo</span>
                                                <input
                                                  className="adm_ativo_checkbox"
                                                  type="checkbox"
                                                  checked={produto.ativo}
                                                  disabled={atualizandoAtivo}
                                                  onChange={() => setAlterandoAtivo(produto)}
                                                  aria-label={produto.ativo ? 'Produto ativo' : 'Produto inativo'}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
                <ModalButton
                    title="Excluir Produto"
                    mostrar={excluindo !== null}
                    mensagem={`Tem certeza que deseja excluir o produto "${excluindo?.nome}"?`}
                    textoConfirmar="Excluir"
                    textoCancelar="Cancelar"
                    aoConfirmar={excluir}
                    aoFechar={() => setExcluindo(null)}
                />
                <ModalButton
                    title={`${alterandoAtivo?.ativo ? 'Inativar' : 'Ativar'} Produto`}
                    mostrar={alterandoAtivo !== null}
                    mensagem='Confirme a alteração de status do produto.'
                    textoConfirmar={alterandoAtivo?.ativo ? 'Inativar' : 'Ativar'}
                    textoCancelar="Cancelar"
                    aoConfirmar={confirmarAlteracaoAtivo}
                    aoFechar={() => {
                        if(!atualizandoAtivo) setAlterandoAtivo(null);
                    }}
                />
            </main>
        </>
    )
}

export default AdmProdutos;