import CampanhaCard from '../components/CampanhaCard'

function Home({ campanhas, isLoading, isError }) {
  const campanhasAtivas = campanhas.filter(
    (campanha) => campanha.status === 'Ativa'
  )

  return (
    <section className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-red-700 mb-4">
        Bem-vindo à plataforma de doação de sangue
      </h2>

      <p className="mb-6">
        Conheça as campanhas disponíveis e ajude a salvar vidas.
      </p>

      <h2 className="text-xl font-bold mb-4">
        Campanhas ativas
      </h2>

      {isLoading && (
        <p>Carregando campanhas...</p>
      )}

      {isError && (
        <p className="text-red-600">
          Erro ao carregar campanhas.
        </p>
      )}

      {!isLoading && !isError && campanhasAtivas.length === 0 && (
        <p>Nenhuma campanha ativa encontrada.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {campanhasAtivas.map((campanha) => (
          <CampanhaCard
            key={campanha.id_campanha}
            campanha={campanha}
          />
        ))}
      </div>
    </section>
  )
}

export default Home