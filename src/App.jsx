import { useState } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import CampanhaCard from './components/CampanhaCard'

const campanhas = [
  {
    id: 1,
    nome: 'Doe Sangue, Doe Vida',
    data: '10/12/2026',
    tipoSanguineo: 'Todos',
    status: 'Ativa',
    encerrada: false
  },
  {
    id: 2,
    nome: 'Campanha Solidária',
    data: '15/12/2026',
    tipoSanguineo: 'O+',
    status: 'Ativa',
    encerrada: false
  },
  {
    id: 3,
    nome: 'Doe Esperança',
    data: '01/12/2026',
    tipoSanguineo: 'A+',
    status: 'Encerrada',
    encerrada: true
  },
  {
    id: 4,
    nome: 'Sangue que Salva',
    data: '25/11/2026',
    tipoSanguineo: 'B+',
    status: 'Encerrada',
    encerrada: true
  },
]

function App() {
  const [somenteAtivas, setSomenteAtivas] = useState(false)

  const campanhasExibidas = somenteAtivas
    ? campanhas.filter((campanha) => !campanha.encerrada)
    : campanhas

  const total = campanhas.length

  const ativas = campanhas.filter(
    (campanha) => !campanha.encerrada
  ).length

  const encerradas = campanhas.filter(
    (campanha) => campanha.encerrada
  ).length

  return (
    <main className="min-h-screen bg-gray-100">
      <Header />

      <Dashboard
        total={total}
        ativas={ativas}
        encerradas={encerradas}
      />

      <section className="p-6">
        <h2 className="mb-4 text-2xl font-bold">
          Campanhas de doação
        </h2>

        <button
          onClick={() => setSomenteAtivas(!somenteAtivas)}
          className="mb-4 rounded-lg bg-red-800 px-4 py-2 font-bold text-white"
        >
          {somenteAtivas
            ? 'Mostrar todas'
            : 'Mostrar somente ativas'}
        </button>

        <p className="mb-4 text-gray-600">
          Exibindo {campanhasExibidas.length} campanha(s)
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          {campanhasExibidas.map((campanha) => (
            <CampanhaCard
              key={campanha.id}
              nome={campanha.nome}
              data={campanha.data}
              tipoSanguineo={campanha.tipoSanguineo}
              status={campanha.status}
              encerrada={campanha.encerrada}
            />
          ))}
        </div>
      </section>
    </main>
  )
}

export default App