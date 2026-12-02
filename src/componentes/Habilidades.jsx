import { secoes, habilidades } from '../dados.js'

export default function Habilidades() {
  return (
    <section id="habilidades" className="secao secao--clara">
      <div className="container">
        <h2>{secoes.habilidades.titulo}</h2>
        <p className="subtitulo">{secoes.habilidades.subtitulo}</p>
        <div className="grade">
          {habilidades.map((grupo) => (
            <article key={grupo.id} className="cartao">
              <h3>{grupo.grupo}</h3>
              {grupo.itens.map((item) => (
                <span key={`${grupo.id}-${item}`} className="tag">
                  {item}
                </span>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
