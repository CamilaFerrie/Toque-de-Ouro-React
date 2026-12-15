import "./DetProduto.css";
import { useParams } from "react-router-dom";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import type { Produto } from "../../types/Produto";
import type { Avaliacao } from "../../types/Avaliacao";
import produtoService from "../../services/produtoService";
import avaliacaoService from "../../services/avaliacaoService";

function DetProduto() {
  const { id } = useParams();
  const produtoId = Number(id);
  const [produto, setProduto] = useState<Produto | null>(null);
  const [erro, setErro] = useState("");
  const [avaliacoes, setAvaliacoes] = useState<Avaliacao[]>([]);
  const [carregandoAvaliacoes, setCarregandoAvaliacoes] = useState(false);

  const [nomeAutor, setNomeAutor] = useState("");
  const [nota, setNota] = useState(10);
  const [comentario, setComentario] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [erroAvaliacao, setErroAvaliacao] = useState("");
  const [msgAvaliacao, setMsgAvaliacao] = useState("");

  useEffect(() => {
    if (!Number.isInteger(produtoId) || produtoId < 1) return;
    produtoService
      .buscar(produtoId)
      .then((item) => setProduto(item))
      .catch(() => setErro("Produto não encontrado!"));
  }, [produtoId]);

  useEffect(() => {
    if (!Number.isInteger(produtoId) || produtoId < 1) return;
    setCarregandoAvaliacoes(true);
    avaliacaoService
      .listarPorProduto(produtoId)
      .then((lista) => setAvaliacoes(lista))
      .catch(() => setAvaliacoes([]))
      .finally(() => setCarregandoAvaliacoes(false));
  }, [produtoId]);

  const mediaNota = useMemo(() => {
    if (avaliacoes.length === 0) return null;
    const soma = avaliacoes.reduce((acc, a) => acc + a.nota, 0);
    return soma / avaliacoes.length;
  }, [avaliacoes]);

  async function enviarAvaliacao(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErroAvaliacao("");
    setMsgAvaliacao("");

    if (!nomeAutor.trim()) {
      setErroAvaliacao("Informe seu nome.");
      return;
    }
    if (!comentario.trim()) {
      setErroAvaliacao("Escreva um comentário.");
      return;
    }
    if (nota < 0 || nota > 10) {
      setErroAvaliacao("A nota deve ser entre 0 e 10.");
      return;
    }

    setEnviando(true);
    try {
      // Comentários públicos: userId 0 (visitante). Login só para admin.
      const nova = await avaliacaoService.criar({
        produtoId,
        userId: 0,
        nomeAutor: nomeAutor.trim(),
        nota,
        comentario: comentario.trim(),
      });
      setAvaliacoes((anteriores) => [nova, ...anteriores]);
      setComentario("");
      setNomeAutor("");
      setNota(10);
      setMsgAvaliacao("Avaliação enviada com sucesso!");
    } catch {
      setErroAvaliacao("Não foi possível enviar a avaliação. Tente novamente.");
    } finally {
      setEnviando(false);
    }
  }

  if (!Number.isInteger(produtoId) || produtoId < 1) {
    return (
      <main className="det_container">
        <p>Produto inválido!</p>
      </main>
    );
  }

  if (!produto) {
    return (
      <main className="det_container">
        <p>{erro || "Carregando..."}</p>
      </main>
    );
  }

  const imagem = produto.imagem.startsWith("http")
    ? produto.imagem
    : `http://localhost:3000${produto.imagem.startsWith("/") ? "" : "/"}${produto.imagem}`;

  const whatsappUrl = `https://web.whatsapp.com/send?phone=551142252001&text=${encodeURIComponent(
    `Olá, gostaria de encomendar ${produto.nome}`
  )}`;

  return (
    <main>
      <section className="det_produto_especifico">
        <img className="det_img_prod_web" src={imagem} alt={produto.nome} />
        <div className="det_caixa">
          <h1>Produto Específico</h1>
          <div className="det_titulo det_titulo_esquerda">
            <h2>{produto.nome}</h2>
            <div className="det_linha det_linha_esquerda">
              <hr />
              <svg width="17" height="23" viewBox="0 0 17 23" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M16.5922 13.8271C14.2112 20.0818 8.50704 16.2979 8.50704 16.2979C6.75692 20.0406 3.86597 22.4474 0.52993 22.4611C-0.165799 22.4611 -0.187405 21.3447 0.52993 21.3447C3.31284 21.3309 5.73709 19.3909 7.32301 16.307C5.54695 17.0345 2.19795 17.5836 0.339793 12.546C5.05001 10.4916 7.21497 13.0584 8.04466 14.6278C8.47247 13.5114 8.77928 12.2989 8.97806 10.9812C8.97806 10.9812 2.94121 11.9832 2.51773 6.49262C7.66439 4.30096 9.11202 10.002 9.11202 10.002C9.18116 9.23791 9.25463 7.59531 9.25463 7.55871C9.25463 7.55871 4.66109 4.18657 7.60821 0C12.9925 1.96746 10.2615 7.4306 10.2615 7.4306C10.2831 7.5038 10.2831 8.51956 10.2615 8.95881C10.2615 8.95881 12.2147 4.88662 16.1557 6.3279C15.9742 12.4591 10.0238 11.1962 10.0238 11.1962C9.83368 12.4499 9.53983 13.6395 9.15956 14.7422C9.15956 14.7422 12.7462 10.5419 16.5922 13.8271Z" fill="#E5C271"/>
              </svg>
            </div>
          </div>
          <div className="det_produto_container">
            <img className="det_img_prod_mobile" src={imagem} alt={produto.nome} />
            <div className="det_box_texto">
              <p className="det_descricao">{produto.descricaoLonga || produto.descricaoCurta}</p>
              <p className="det_preco">
                Preço:{" "}
                <span>
                  {produto.preco.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </span>
              </p>
              {mediaNota !== null && (
                <p className="det_media_nota">
                  Média: {mediaNota.toFixed(1)} / 10 ({avaliacoes.length}{" "}
                  {avaliacoes.length === 1 ? "avaliação" : "avaliações"})
                </p>
              )}
              <a
                className="det_botao_comprar"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Comprar
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="det_avaliacoes">
        <div className="det_titulo">
          <h2>AVALIAÇÕES</h2>
          <div className="det_linha">
            <hr />
            <svg width="17" height="23" viewBox="0 0 17 23" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M16.5922 13.8271C14.2112 20.0818 8.50704 16.2979 8.50704 16.2979C6.75692 20.0406 3.86597 22.4474 0.52993 22.4611C-0.165799 22.4611 -0.187405 21.3447 0.52993 21.3447C3.31284 21.3309 5.73709 19.3909 7.32301 16.307C5.54695 17.0345 2.19795 17.5836 0.339793 12.546C5.05001 10.4916 7.21497 13.0584 8.04466 14.6278C8.47247 13.5114 8.77928 12.2989 8.97806 10.9812C8.97806 10.9812 2.94121 11.9832 2.51773 6.49262C7.66439 4.30096 9.11202 10.002 9.11202 10.002C9.18116 9.23791 9.25463 7.59531 9.25463 7.55871C9.25463 7.55871 4.66109 4.18657 7.60821 0C12.9925 1.96746 10.2615 7.4306 10.2615 7.4306C10.2831 7.5038 10.2831 8.51956 10.2615 8.95881C10.2615 8.95881 12.2147 4.88662 16.1557 6.3279C15.9742 12.4591 10.0238 11.1962 10.0238 11.1962C9.83368 12.4499 9.53983 13.6395 9.15956 14.7422C9.15956 14.7422 12.7462 10.5419 16.5922 13.8271Z" fill="#E5C271"/>
            </svg>
            <hr />
          </div>
        </div>

        <div className="det_avaliacoes_container">
          <form className="det_form_avaliacao" onSubmit={enviarAvaliacao}>
            <h3>Deixe sua avaliação</h3>

            <label className="det_label" htmlFor="det-nome">
              Nome
            </label>
            <input
              id="det-nome"
              className="det_input_nota"
              type="text"
              placeholder="Seu nome"
              value={nomeAutor}
              onChange={(e) => setNomeAutor(e.target.value)}
              required
            />

            <label className="det_label" htmlFor="det-nota">
              Nota (0 a 10)
            </label>
            <input
              id="det-nota"
              className="det_input_nota"
              type="number"
              min={0}
              max={10}
              step={0.5}
              value={nota}
              onChange={(e) => setNota(Number(e.target.value))}
              required
            />

            <label className="det_label" htmlFor="det-comentario">
              Comentário
            </label>
            <textarea
              id="det-comentario"
              className="det_textarea_comentario"
              rows={4}
              placeholder="Conte o que achou desta peça..."
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              required
            />

            {erroAvaliacao && <p className="det_alerta_erro">{erroAvaliacao}</p>}
            {msgAvaliacao && <p className="det_alerta_ok">{msgAvaliacao}</p>}

            <button className="det_botao_enviar" type="submit" disabled={enviando}>
              {enviando ? "Enviando..." : "Enviar avaliação"}
            </button>
          </form>

          <div className="det_lista_avaliacoes">
            {carregandoAvaliacoes && <p>Carregando avaliações...</p>}
            {!carregandoAvaliacoes && avaliacoes.length === 0 && (
              <p className="det_sem_avaliacoes">Ainda não há avaliações para este produto.</p>
            )}
            {avaliacoes.map((av) => (
              <article className="det_perfil_avaliacao" key={av.id}>
                <div className="det_topo_avaliacao">
                  <div className="det_perfil_info">
                    <strong>{av.nomeAutor}</strong>
                    <span>
                      {av.criadoEm
                        ? new Date(av.criadoEm).toLocaleDateString("pt-BR")
                        : ""}
                    </span>
                  </div>
                </div>
                <div className="det_estrelas" aria-label={`Nota ${av.nota} de 10`}>
                  {Array.from({ length: 5 }).map((_, i) => {
                    const preenchida = av.nota / 2 > i;
                    return (
                      <svg
                        key={i}
                        className={preenchida ? "det_estrela_cheia" : "det_estrela_vazia"}
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        aria-hidden="true"
                      >
                        <path
                          fill="currentColor"
                          d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                        />
                      </svg>
                    );
                  })}
                  <span className="det_nota_numero">{Number(av.nota).toFixed(1)}</span>
                </div>
                <div className="det_comentario">
                  <p>{av.comentario}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default DetProduto;
