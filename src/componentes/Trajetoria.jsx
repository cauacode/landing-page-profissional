import { secoes, trajetoria } from '../dados.js'

export default function Trajetoria() {
  return (
    <section id="trajetoria" className="secao secao--clara">
      <div className="container">
        <h2>{secoes.trajetoria.titulo}</h2>
        <p className="subtitulo">{secoes.trajetoria.subtitulo}</p>
        <ol className="linha-do-tempo">
          {trajetoria.map((marco) => (
            <li key={marco.id}>
              <span className="numero">{marco.periodo}</span>
              <h3>{marco.titulo}</h3>
              <p>{marco.descricao}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
