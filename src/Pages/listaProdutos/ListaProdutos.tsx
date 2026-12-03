import './ListaProdutos.css'

function ListaProdutos(){
    return(
        <>
          <main>




        <div className="catalogo">


            <h2>Nosso Catálogo</h2>
            <div className="divisor-dourado">
                <img  src="../Ícones/pagelines-brands-solid-full 1.png" alt="" />
            </div>
            <p>
                Peças únicas feita a mão para transformar
                seu cotidiano em momentos especiais.
            </p>
        </div>


        <div className="produtos">


            <article className="produto">
                <img  src="../Imagens/pratos ceramica 1.png"
                    alt="Prato de Cerâmica Artesanal" />
                <h2>Pratos de Cerâmica Artesanal</h2>
                <p>Peças feitas à mão com acabamento delicado e tons naturais.</p>
                <span className="preco">Preço: R$ 189,00</span>
                <a href=""https://wa.me/5511098567?text=Olá! Quero pedir os Pratos de cerâmica artesanal""
                 className="btn-pedido">Fazer pedido</a>
            </article>


            <article className="produto">
                <img  src="../Imagens/copo 1.png"
                    alt="Caneca de cerâmica artesanal" />
                <h2>Caneca Aurora</h2>
                <p>
                    Uma caneca exclusiva com formas orgânicas
                    para deixar seus momentos mais especiais.
                </p>
                <span className="preco">Preço: R$ 89,00</span>
                <a href=""https://wa.me/5511098567?text=Olá! Quero pedir os Pratos de cerâmica artesanal""
                 className="btn-pedido">Fazer pedido</a>
            </article>


            <article className="produto">
                <img  src="../Imagens/bows 1.png"
                    alt="Tigelas de cerâmica em tons naturais" />
                <h2>Bowls de Cerâmica</h2>
                <p>
                    Design minimalista e acabamento artesanal
                    para trazer delicadeza à sua mesa.
                </p>
                <span className="preco">Preço: R$ 119,00</span>
                <a href=""https://wa.me/5511098567?text=Olá! Quero pedir os Pratos de cerâmica artesanal""
                 className="btn-pedido">Fazer pedido</a>
            </article>


            <article className="produto">
                <img  src="../Imagens/Vaso Kintsugi com Eucalipto no Lar.png"
                    alt="Vaso minimalista de cerâmica" />
                <h2>Vaso Serena</h2>
                <p>
                    Um vaso de linhas suaves que combina com
                    diferentes ambientes e decorações.
                </p>
                <span className="preco">Preço: R$ 79,00</span>
                <a href=""https://wa.me/5511098567?text=Olá! Quero pedir os Pratos de cerâmica artesanal""
                 className="btn-pedido">Fazer pedido</a>
            </article>


            <article className="produto">
                <img  src="../Imagens/jara de barro.jpg"
                    alt="Jarra artesanal de cerâmica" />
                <h2>Jarra Terra</h2>
                <p>
                    Cerâmica com tons terrosos e formato
                    elegante para decorar ou servir.
                </p>
                <span className="preco">Preço: R$ 139,00</span>
                <a href=""https://wa.me/5511098567?text=Olá! Quero pedir os Pratos de cerâmica artesanal""
                 className="btn-pedido">Fazer pedido</a>
            </article>


            <article className="produto">
                <img  src="../Imagens/b6IJZ.jpg"
                    alt="Peça decorativa artesanal" />
                <h2>Bule Jardim</h2>
                <p>
                    Uma peça decorativa inspirada na natureza,
                    com presença delicada e atemporal.
                </p>
                <span className="preco">Preço: R$ 169,00</span>
                <a href=""https://wa.me/5511098567?text=Olá! Quero pedir os Pratos de cerâmica artesanal""
                 className="btn-pedido">Fazer pedido</a>
            </article>


        </div>




    </main>
        </>
    )
}

export default ListaProdutos;