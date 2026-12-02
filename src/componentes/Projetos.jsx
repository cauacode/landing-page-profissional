import { secoes, projetos } from '../dados.js'
import CardProjeto from './CardProjeto.jsx'

export default function Projetos() {
  return (
    <section id="projetos" className="secao secao--escura">
      <div className="container">
        <h2>{secoes.projetos.titulo}</h2>
        <p className="subtitulo">{secoes.projetos.subtitulo}</p>
        <div className="grade grade--projetos">
          {projetos.map((projeto) => (
            <CardProjeto
              key={projeto.id}
              nome={projeto.nome}
              descricao={projeto.descricao}
              imagem={projeto.imagem}
              alt={projeto.alt}
              tecnologias={projeto.tecnologias}
              codigo={projeto.codigo}
              online={projeto.online}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
