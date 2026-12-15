import { Link } from "react-router-dom";
import "./Card.css";

type CardProps = {
  id: number;
  imgProduto: string;
  nome: string;
  descricao: string;
  valor: number;
  quantidadeAvaliacoes?: number;
  nota?: number;
};

function Card({
  id,
  imgProduto,
  nome,
  descricao,
  valor,
}: CardProps) {
  const precoFormatado = valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <Link to={`/detalheProduto/${id}`} className="prod_card_link">
      <article className="prod_card">
        <figure>
          <img
            src={imgProduto}
            alt={nome}
            loading="lazy"
            onError={(e) => {
              const el = e.currentTarget;
              // tenta sem leading slash duplicado / fallback
              if (!el.dataset.fallback) {
                el.dataset.fallback = "1";
                const src = el.src;
                // se path da API falhar, tenta caminho relativo de assets não disponível — deixa placeholder
                el.style.background = "#ebe6de";
                el.alt = nome + " (imagem indisponível)";
              }
            }}
          />
        </figure>
        <h2>{nome}</h2>
        <p className="card_desc">{descricao}</p>
        <p className="card_rodape">
          <data value={valor}>{precoFormatado}</data>
        </p>
      </article>
    </Link>
  );
}

export default Card;
