import { pessoa } from '../dados.js'

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="container">
        {pessoa.nome} · {pessoa.cidade} · {pessoa.ano}
      </div>
    </footer>
  )
}
