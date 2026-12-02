import { useState } from 'react'
import CampanhaCard from '../components/CampanhaCard'

function Campanhas({ campanhas, isLoading, isError }) {
  const [filtro, setFiltro] = useState('Todas')

  const campanhasFiltradas = campanhas.filter(
    (campanha) =>
      filtro === 'Todas' || campanha.status === filtro
  )

  return (
    <section className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-red-700 mb-4">
        Campanhas de doação
      </h2>

      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setFiltro('Todas')}
          className="bg-red-700 text-white px-4 py-2 rounded"
        >
          Todas
        </button>

        <button
          onClick={() => setFiltro('Ativa')}
          className="bg-green-700 text-white px-4 py-2 rounded"
        >
          Ativas
        </button>

        <button
          onClick={() => setFiltro('Encerrada')}
          className="bg-gray-600 text-white px-4 py-2 rounded"
        >
          Encerradas
        </button>
      </div>

      {isLoading && (
        <p>Carregando campanhas...</p>
      )}

      {isError && (
        <p className="text-red-600">
          Erro ao carregar campanhas.
        </p>
      )}

      {!isLoading && !isError && campanhasFiltradas.length === 0 && (
        <p>Nenhuma campanha encontrada.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {campanhasFiltradas.map((campanha) => (
          <CampanhaCard
            key={campanha.id_campanha}
            campanha={campanha}
          />
        ))}
      </div>
    </section>
  )
}

export default Campanhas