import { secoes, servicos } from '../dados.js'

export default function Servicos() {
  return (
    <section id="servicos" className="secao secao--escura">
      <div className="container">
        <h2>{secoes.servicos.titulo}</h2>
        <p className="subtitulo">{secoes.servicos.subtitulo}</p>
        <div className="grade">
          {servicos.map((servico) => (
            <article key={servico.id} className="cartao">
              <span className="numero">
                {String(servico.id).padStart(2, '0')}
              </span>
              <h3>{servico.nome}</h3>
              <p>{servico.descricao}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
