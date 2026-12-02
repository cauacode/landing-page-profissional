import Cabecalho from './componentes/Cabecalho.jsx'
import Inicio from './componentes/Inicio.jsx'
import Sobre from './componentes/Sobre.jsx'
import Servicos from './componentes/Servicos.jsx'
import Habilidades from './componentes/Habilidades.jsx'
import Projetos from './componentes/Projetos.jsx'
import Trajetoria from './componentes/Trajetoria.jsx'
import Contato from './componentes/Contato.jsx'
import Rodape from './componentes/Rodape.jsx'

export default function App() {
  return (
    <>
      <Cabecalho />
      <main>
        <Inicio />
        <Sobre />
        <Servicos />
        <Habilidades />
        <Projetos />
        <Trajetoria />
        <Contato />
      </main>
      <Rodape />
    </>
  )
}
