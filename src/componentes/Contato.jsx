import { secoes, contatos } from '../dados.js'

export default function Contato() {
  return (
    <section id="contato" className="secao">
      <div className="container contato">
        <h2>{secoes.contato.titulo}</h2>
        <p className="subtitulo">{secoes.contato.subtitulo}</p>
        {contatos.map((contato) => (
          <a
            key={contato.id}
            className={
              contato.principal
                ? 'botao botao--primario'
                : 'botao botao--secundario'
            }
            href={contato.href}
            target={contato.id === 'email' ? undefined : '_blank'}
            rel={contato.id === 'email' ? undefined : 'noopener noreferrer'}
          >
            {contato.rotulo}
          </a>
        ))}
      </div>
    </section>
  )
}
