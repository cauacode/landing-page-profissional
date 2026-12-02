import { pessoa } from '../dados.js'

export default function Inicio() {
  return (
    <section id="inicio" className="secao secao--escura secao--inicio">
      <div className="container grade grade--inicio">
        <div>
          <span className="tag">{pessoa.titulo}</span>
          <h1 className="inicio__titulo">Olá, eu sou {pessoa.primeiroNome}.</h1>
          <p className="inicio__frase">{pessoa.frase}</p>
          <a className="botao botao--primario" href="#projetos">
            Ver projetos
          </a>
          <a className="botao botao--secundario" href="#contato">
            Entrar em contato
          </a>
        </div>
        <div className="ilustracao">
          <img
            src={pessoa.ilustracao}
            alt={pessoa.ilustracaoAlt}
            width="480"
            height="400"
          />
        </div>
      </div>
    </section>
  )
}
