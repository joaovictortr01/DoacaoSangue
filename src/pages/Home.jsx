import Dashboard from '../components/Dashboard'

function Home({ campanhas }) {
  const total = campanhas.length

  const ativas = campanhas.filter(
    (campanha) => !campanha.encerrada
  ).length

  const encerradas = campanhas.filter(
    (campanha) => campanha.encerrada
  ).length

  return (
    <div>
      <section className="p-6">
        <h2 className="mb-4 text-2xl font-bold">
          Bem-vindo à plataforma de doação de sangue
        </h2>

        <p className="text-gray-600">
          Acompanhe campanhas de doação e ajude a salvar vidas.
        </p>
      </section>

      <Dashboard
        total={total}
        ativas={ativas}
        encerradas={encerradas}
      />
    </div>
  )
}

export default Home