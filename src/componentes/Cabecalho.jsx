import { pessoa, menu } from '../dados.js'

export default function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="container cabecalho__interno">
        <strong className="cabecalho__nome">{pessoa.nome}</strong>
        <nav aria-label="Menu principal">
          {menu.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.rotulo}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
