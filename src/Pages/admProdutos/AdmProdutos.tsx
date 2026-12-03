import './AdmProdutos.css'

function AdmProdutos() {
    return (
        <>
            <main>
                <section className="login">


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


                    <form action="">
                        <div className="inputs_forms">
                            <div className="form_coluna1">
                                <div className="linha_form lf_coluna">
                                    <label htmlFor="nome">NOME</label>
                                    <input placeholder="Ex: Nome do Produto" type="text" name="nome" id="nome" />
                                </div>
                            </div>


                            <div className="linha_form lf_linha juncao">
                                <div className="input_cat lf_coluna">
                                    <label htmlFor="categorias">CATEGORIAS</label>
                                    <input placeholder="Ex: Vasos, Decorações, Casa" type="text" name="categorias" id="categorias" />
                                </div>
                                <div className="inputs_img">
                                    <label htmlFor="imagem">
                                        <svg width="50px" height="100px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g id="Interface / Download">
                                                <path id="Vector" d="M6 21H18M12 3V17M12 17L17 12M12 17L7 12" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                            </g>
                                        </svg>
                                    </label>
                                    <input type="file" name="imagem" id="imagem" accept="image/*" />
                                </div>
                            </div>


                            <div className="linha_form lf_linha">
                                <div className="input_cat lf_coluna">
                                    <label htmlFor="desc_curta">DESCRIÇÃO CURTA</label>
                                    <textarea id="desc_curta" rows="2" placeholder="Ex: Cerâmica premium, design sofisticado e acabamento delicado com detalhes exclusivos"></textarea>


                                </div>
                            </div>


                            <div className="linha_form lf_linha">
                                <div className="input_cat lf_coluna">
                                    <label htmlFor="descricao_longa">DESCRIÇÃO LONGA</label>
                                    <textarea id="desc_longa" rows="1" placeholder="Ex: Descubra a beleza da cerâmica sofisticada, onde cada peça é cuidadosamente desenvolvida para unir arte, delicadeza e funcionalidade. Com design exclusivo, acabamento refinado e atenção especial aos detalhes, nossos produtos transformam momentos simples em experiências especiais. Inspiradas na elegância e na estética contemporânea, as peças combinam qualidade, personalidade e charme, trazendo sofisticação para sua casa e tornando cada ambiente ainda mais acolhedor e elegante"></textarea>
                                </div>
                            </div>
                        </div>
                        <input type="button" value="CADASTRAR" />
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
                            <hr />
                        </div>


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

                                <tr>
                                    <td data-cell="NOME">GEKLAI KSIIWB LLAOIW</td>
                                    <td data-cell="CATEGORIAS">GEKLAI KSIIWB LLAOIW TELWWDDD</td>
                                    <td data-cell="DESCRIÇÃO">GEKLAI KSIIWB LLAOIW TELWWDDD TEJLKALLLÇÇ</td>
                                    <td data-cell="DELETAR">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M232.7 69.9C237.1 56.8 249.3 48 263.1 48L377 48C390.8 48 403 56.8 407.4 69.9L416 96L512 96C529.7 96 544 110.3 544 128C544 145.7 529.7 160 512 160L128 160C110.3 160 96 145.7 96 128C96 110.3 110.3 96 128 96L224 96L232.7 69.9zM128 208L512 208L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 208zM216 272C202.7 272 192 282.7 192 296L192 488C192 501.3 202.7 512 216 512C229.3 512 240 501.3 240 488L240 296C240 282.7 229.3 272 216 272zM320 272C306.7 272 296 282.7 296 296L296 488C296 501.3 306.7 512 320 512C333.3 512 344 501.3 344 488L344 296C344 282.7 333.3 272 320 272zM424 272C410.7 272 400 282.7 400 296L400 488C400 501.3 410.7 512 424 512C437.3 512 448 501.3 448 488L448 296C448 282.7 437.3 272 424 272z" /></svg>
                                    </td>
                                </tr>
                                <tr>
                                    <td data-cell="NOME">GEKLAI KSIIWB LLAOIW</td>
                                    <td data-cell="CATEGORIAS">GEKLAI KSIIWB LLAOIW TELWWDDD</td>
                                    <td data-cell="DESCRIÇÃO">GEKLAI KSIIWB LLAOIW TELWWDDD TEJLKALLLÇÇ</td>
                                    <td data-cell="DELETAR">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M232.7 69.9C237.1 56.8 249.3 48 263.1 48L377 48C390.8 48 403 56.8 407.4 69.9L416 96L512 96C529.7 96 544 110.3 544 128C544 145.7 529.7 160 512 160L128 160C110.3 160 96 145.7 96 128C96 110.3 110.3 96 128 96L224 96L232.7 69.9zM128 208L512 208L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 208zM216 272C202.7 272 192 282.7 192 296L192 488C192 501.3 202.7 512 216 512C229.3 512 240 501.3 240 488L240 296C240 282.7 229.3 272 216 272zM320 272C306.7 272 296 282.7 296 296L296 488C296 501.3 306.7 512 320 512C333.3 512 344 501.3 344 488L344 296C344 282.7 333.3 272 320 272zM424 272C410.7 272 400 282.7 400 296L400 488C400 501.3 410.7 512 424 512C437.3 512 448 501.3 448 488L448 296C448 282.7 437.3 272 424 272z" /></svg>
                                    </td>
                                </tr>
                                <tr>
                                    <td data-cell="NOME">GEKLAI KSIIWB LLAOIW</td>
                                    <td data-cell="CATEGORIAS">GEKLAI KSIIWB LLAOIW TELWWDDD</td>
                                    <td data-cell="DESCRIÇÃO">GEKLAI KSIIWB LLAOIW TELWWDDD TEJLKALLLÇÇ</td>
                                    <td data-cell="DELETAR">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M232.7 69.9C237.1 56.8 249.3 48 263.1 48L377 48C390.8 48 403 56.8 407.4 69.9L416 96L512 96C529.7 96 544 110.3 544 128C544 145.7 529.7 160 512 160L128 160C110.3 160 96 145.7 96 128C96 110.3 110.3 96 128 96L224 96L232.7 69.9zM128 208L512 208L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 208zM216 272C202.7 272 192 282.7 192 296L192 488C192 501.3 202.7 512 216 512C229.3 512 240 501.3 240 488L240 296C240 282.7 229.3 272 216 272zM320 272C306.7 272 296 282.7 296 296L296 488C296 501.3 306.7 512 320 512C333.3 512 344 501.3 344 488L344 296C344 282.7 333.3 272 320 272zM424 272C410.7 272 400 282.7 400 296L400 488C400 501.3 410.7 512 424 512C437.3 512 448 501.3 448 488L448 296C448 282.7 437.3 272 424 272z" /></svg>
                                    </td>
                                </tr>
                                <tr>
                                    <td data-cell="NOME">GEKLAI KSIIWB LLAOIW</td>
                                    <td data-cell="CATEGORIAS">GEKLAI KSIIWB LLAOIW TELWWDDD</td>
                                    <td data-cell="DESCRIÇÃO">GEKLAI KSIIWB LLAOIW TELWWDDD TEJLKALLLÇÇ</td>
                                    <td data-cell="DELETAR">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M232.7 69.9C237.1 56.8 249.3 48 263.1 48L377 48C390.8 48 403 56.8 407.4 69.9L416 96L512 96C529.7 96 544 110.3 544 128C544 145.7 529.7 160 512 160L128 160C110.3 160 96 145.7 96 128C96 110.3 110.3 96 128 96L224 96L232.7 69.9zM128 208L512 208L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 208zM216 272C202.7 272 192 282.7 192 296L192 488C192 501.3 202.7 512 216 512C229.3 512 240 501.3 240 488L240 296C240 282.7 229.3 272 216 272zM320 272C306.7 272 296 282.7 296 296L296 488C296 501.3 306.7 512 320 512C333.3 512 344 501.3 344 488L344 296C344 282.7 333.3 272 320 272zM424 272C410.7 272 400 282.7 400 296L400 488C400 501.3 410.7 512 424 512C437.3 512 448 501.3 448 488L448 296C448 282.7 437.3 272 424 272z" /></svg>
                                    </td>
                                </tr>

                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </>
    )
}

export default AdmProdutos;