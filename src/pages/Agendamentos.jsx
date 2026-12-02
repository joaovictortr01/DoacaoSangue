import { useState, useContext } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import UsuarioContext from '../context/UsuarioContext'
import {
  buscarAgendamentos,
  cadastrarAgendamento
} from '../services/agendamentos'

function Agendamentos({ campanhas }) {
  const usuario = useContext(UsuarioContext)

  const [campanha, setCampanha] = useState('')
  const [horario, setHorario] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')
  const [salvando, setSalvando] = useState(false)

  const queryClient = useQueryClient()

  const {
    data: agendamentos = [],
    isLoading,
    isError
  } = useQuery({
    queryKey: ['agendamentos', usuario.user_id],
    queryFn: () => buscarAgendamentos(usuario.user_id)
  })

  const campanhasAtivas = campanhas.filter(
    (item) => item.status === 'Ativa'
  )

  const campanhaSelecionada = campanhasAtivas.find(
    (item) => item.id_campanha === Number(campanha)
  )

  async function agendar(event) {
    event.preventDefault()

    setMensagem('')
    setErro('')

    if (!campanhaSelecionada) {
      setErro('Selecione uma campanha válida.')
      return
    }

    setSalvando(true)

    const agendamento = {
      id_campanha: Number(campanha),
      user_id: usuario.user_id,
      data_agendamento: campanhaSelecionada.data_campanha,
      horario: horario,
      status: 'Pendente'
    }

    try {
      await cadastrarAgendamento(agendamento)

      await queryClient.invalidateQueries({
        queryKey: ['agendamentos']
      })

      setMensagem('Agendamento realizado com sucesso!')
      setCampanha('')
      setHorario('')
    } catch (error) {
      setErro(error.message)
    } finally {
      setSalvando(false)
    }
  }

  return (
    <section className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-red-700 mb-6">
        Meus agendamentos
      </h2>

      {usuario.perfil === 'Usuário comum' && (
        <form
          onSubmit={agendar}
          className="bg-white p-6 rounded shadow flex flex-col gap-4"
        >
          <h3 className="text-xl font-bold">
            Agendar doação
          </h3>

          <label>Campanha</label>

          <select
            value={campanha}
            onChange={(e) => setCampanha(e.target.value)}
            className="border rounded p-2"
            required
          >
            <option value="">Selecione uma campanha</option>

            {campanhasAtivas.map((item) => (
              <option
                key={item.id_campanha}
                value={item.id_campanha}
              >
                {item.nome}
              </option>
            ))}
          </select>

          {campanhasAtivas.length === 0 && (
            <p>Nenhuma campanha ativa disponível.</p>
          )}

          {campanhaSelecionada && (
            <p>
              Data: {
                campanhaSelecionada.data_campanha
                  .split('-').reverse().join('/')
              }
            </p>
          )}

          <label>Horário</label>

          <input
            type="time"
            value={horario}
            onChange={(e) => setHorario(e.target.value)}
            className="border rounded p-2"
            required
          />

          <button
            type="submit"
            disabled={salvando || campanhasAtivas.length === 0}
            className="bg-red-700 text-white p-2 rounded"
          >
            {salvando ? 'Agendando...' : 'Agendar doação'}
          </button>

          {mensagem && (
            <p className="text-green-600">{mensagem}</p>
          )}

          {erro && (
            <p className="text-red-600">{erro}</p>
          )}
        </form>
      )}

      <h3 className="text-xl font-bold mt-8 mb-4">
        Agendamentos realizados
      </h3>

      {isLoading && <p>Carregando agendamentos...</p>}

      {isError && (
        <p className="text-red-600">
          Erro ao carregar agendamentos.
        </p>
      )}

      {!isLoading && !isError && agendamentos.length === 0 && (
        <p>Nenhum agendamento realizado.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {agendamentos.map((item) => (
          <article
            key={item.id_agendamento}
            className="bg-white p-5 rounded shadow"
          >
            <h3 className="font-bold text-red-700">
              {item.campanhas?.nome}
            </h3>

            <p>
              Data: {
                item.data_agendamento
                  .split('-').reverse().join('/')
              }
            </p>

            <p>Horário: {item.horario.slice(0, 5)}</p>

            <p className="font-bold mt-2">
              Status: {item.status}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Agendamentos