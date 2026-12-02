import { useState } from 'react'
import CampanhaCard from '../components/CampanhaCard'

function Campanhas({ campanhas }) {
  const [somenteAtivas, setSomenteAtivas] = useState(false)

  const campanhasExibidas = somenteAtivas
    ? campanhas.filter((campanha) => !campanha.encerrada)
    : campanhas

  return (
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
  )
}

export default Campanhas