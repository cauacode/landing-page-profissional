export default function CardProjeto({
  nome,
  descricao,
  imagem,
  alt,
  tecnologias,
  codigo,
  online,
}) {
  return (
    <article className="cartao cartao--projeto">
      <div className="projeto__imagem">
        <img src={imagem} alt={alt} width="320" height="150" loading="lazy" />
      </div>
      <h3>{nome}</h3>
      <p className="projeto__descricao">{descricao}</p>
      <div className="projeto__tecnologias">
        {tecnologias.map((tec) => (
          <span key={tec} className="tag">
            {tec}
          </span>
        ))}
      </div>
      <div className="projeto__links">
        {codigo && (
          <a
            className="link"
            href={codigo}
            target="_blank"
            rel="noopener noreferrer"
          >
            Código
          </a>
        )}
        {online && (
          <a
            className="link"
            href={online}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver online
          </a>
        )}
      </div>
    </article>
  )
}
