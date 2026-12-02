import { secoes, sobre } from '../dados.js'

export default function Sobre() {
  return (
    <section id="sobre" className="secao secao--clara">
      <div className="container">
        <h2>{secoes.sobre.titulo}</h2>
        <p className="subtitulo">{secoes.sobre.subtitulo}</p>
        <p className="sobre__texto">{sobre.texto}</p>
      </div>
    </section>
  )
}
