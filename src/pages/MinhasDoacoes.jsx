import { useContext } from 'react'
import { useQuery } from '@tanstack/react-query'
import UsuarioContext from '../context/UsuarioContext'
import { buscarDoacoes } from '../services/doacoes'

function MinhasDoacoes() {
  const usuario = useContext(UsuarioContext)

  const {
    data: doacoes = [],
    isLoading,
    isError
  } = useQuery({
    queryKey: ['doacoes', usuario.user_id],
    queryFn: () => buscarDoacoes(usuario.user_id)
  })

  return (
    <section className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-red-700 mb-6">
        Minhas doações
      </h2>

      {isLoading && (
        <p>Carregando doações...</p>
      )}

      {isError && (
        <p className="text-red-600">
          Erro ao carregar doações.
        </p>
      )}

      {!isLoading && !isError && doacoes.length === 0 && (
        <p>Nenhuma doação registrada.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {doacoes.map((doacao) => (
          <article
            key={doacao.id_doacao}
            className="bg-white p-5 rounded shadow"
          >
            <h3 className="text-xl font-bold text-red-700 mb-3">
              {doacao.campanhas?.nome}
            </h3>

            <p>
              Data: {
                doacao.data_doacao
                  .split('-').reverse().join('/')
              }
            </p>

            <p>Volume: {doacao.volume} mL</p>

            <p className={
              doacao.status === 'Realizada'
                ? 'text-green-600 font-bold mt-3'
                : 'text-gray-500 font-bold mt-3'
            }>
              {doacao.status}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default MinhasDoacoes