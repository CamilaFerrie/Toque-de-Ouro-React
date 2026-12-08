import { Link } from "react-router-dom";
import './Card.css';
import estrela from '../../assets/estrela.png';
import usuario from '../../assets/usuario.png';

type CardProps = {
    id: number;
    imgProduto: string;
    nome: string;
    descricao: string;
    valor: number;
    quantidadeAvaliacoes: number;
    nota: number;
}

function Card({ 
    id,
    imgProduto, 
    nome, 
    descricao, 
    valor, 
    quantidadeAvaliacoes, 
    nota 
}: CardProps) {
    return (
        <article className="prod_card">
            <figure>
                <img src={imgProduto} alt="foto do produto" />
            </figure>
            <h2>
                <Link to={`/detalheProduto/${id}`}>
                    {nome}
                </Link>
            </h2>
            <p className="card_desc">{descricao}</p>
            <p className="card_rodape">
                <data value={valor}>R$ {valor} </data>
            </p>
        </article>
    )}

    export default Card;