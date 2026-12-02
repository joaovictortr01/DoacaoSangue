import { useContext, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import UsuarioContext from '../context/UsuarioContext'
import {
  buscarAgendamentos,
  atualizarAgendamento
} from '../services/agendamentos'
import { buscarUsuarios } from '../services/doacoes'

function AdminAgendamentos() {
  const usuario = useContext(UsuarioContext)

  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')
  const [salvando, setSalvando] = useState(false)

  const queryClient = useQueryClient()

  const {
    data: agendamentos = [],
    isLoading,
    isError
  } = useQuery({
    queryKey: ['agendamentos', 'admin', usuario.user_id],
    queryFn: () => buscarAgendamentos()
  })

  const {
    data: usuarios = [],
    isLoading: carregandoUsuarios,
    isError: erroUsuarios
  } = useQuery({
    queryKey: ['usuarios', usuario.user_id],
    queryFn: buscarUsuarios
  })

  async function alterarStatus(id, status) {
    setSalvando(true)
    setMensagem('')
    setErro('')

    try {
      await atualizarAgendamento(id, status)

      await queryClient.invalidateQueries({
        queryKey: ['agendamentos']
      })

      setMensagem('Status atualizado com sucesso!')
    } catch (error) {
      setErro(error.message)
    } finally {
      setSalvando(false)
    }
  }

  return (
    <section className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-red-700 mb-6">
        Gerenciar agendamentos
      </h2>

      {mensagem && (
        <p className="text-green-600 mb-4">{mensagem}</p>
      )}

      {erro && (
        <p className="text-red-600 mb-4">{erro}</p>
      )}

      {(isLoading || carregandoUsuarios) && (
        <p>Carregando agendamentos...</p>
      )}

      {(isError || erroUsuarios) && (
        <p className="text-red-600">
          Erro ao carregar os dados.
        </p>
      )}

      {!isLoading && !isError && agendamentos.length === 0 && (
        <p>Nenhum agendamento encontrado.</p>
      )}

      <div className="flex flex-col gap-4">
        {agendamentos.map((item) => (
          <article
            key={item.id_agendamento}
            className="bg-white p-5 rounded shadow"
          >
            <h3 className="font-bold text-red-700">
              {item.campanhas?.nome}
            </h3>

            <p>
              Doador: {
                usuarios.find(
                  (user) => user.user_id === item.user_id
                )?.nome || 'Usuário não encontrado'
              }
            </p>

            <p>
              Data: {
                item.data_agendamento
                  .split('-').reverse().join('/')
              }
            </p>

            <p>Horário: {item.horario.slice(0, 5)}</p>

            <div className="flex flex-col gap-2 mt-3">
              <label>Status do agendamento</label>

              <select
                value={item.status}
                disabled={salvando}
                onChange={(e) =>
                  alterarStatus(
                    item.id_agendamento,
                    e.target.value
                  )
                }
                className="border rounded p-2"
              >
                <option value="Pendente">Pendente</option>
                <option value="Confirmado">Confirmado</option>
                <option value="Cancelado">Cancelado</option>
                <option value="Concluído">Concluído</option>
              </select>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AdminAgendamentos