import { useState, useContext } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import UsuarioContext from '../context/UsuarioContext'

import {
  buscarDoacoes,
  cadastrarDoacao,
  editarDoacao,
  excluirDoacao,
  buscarUsuarios
} from '../services/doacoes'

function AdminDoacoes({ campanhas }) {
  const usuarioAtual = useContext(UsuarioContext)
  const queryClient = useQueryClient()

  const [usuario, setUsuario] = useState('')
  const [campanha, setCampanha] = useState('')
  const [dataDoacao, setDataDoacao] = useState('')
  const [volume, setVolume] = useState('')
  const [status, setStatus] = useState('Realizada')
  const [idEdicao, setIdEdicao] = useState(null)
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')
  const [salvando, setSalvando] = useState(false)

  const {
    data: doacoes = [],
    isLoading,
    isError
  } = useQuery({
    queryKey: ['doacoes', 'admin', usuarioAtual.user_id],
    queryFn: () => buscarDoacoes()
  })

  const {
    data: usuarios = [],
    isLoading: carregandoUsuarios,
    isError: erroUsuarios
  } = useQuery({
    queryKey: ['usuarios', usuarioAtual.user_id],
    queryFn: buscarUsuarios
  })

  function limparFormulario() {
    setUsuario('')
    setCampanha('')
    setDataDoacao('')
    setVolume('')
    setStatus('Realizada')
    setIdEdicao(null)
  }

  async function salvar(event) {
    event.preventDefault()

    setMensagem('')
    setErro('')
    setSalvando(true)

    const doacao = {
      user_id: usuario,
      id_campanha: Number(campanha),
      data_doacao: dataDoacao,
      volume: Number(volume),
      status: status
    }

    try {
      if (idEdicao !== null) {
        await editarDoacao(idEdicao, doacao)
        setMensagem('Doação atualizada com sucesso!')
      } else {
        await cadastrarDoacao(doacao)
        setMensagem('Doação cadastrada com sucesso!')
      }

      await queryClient.invalidateQueries({
        queryKey: ['doacoes']
      })

      limparFormulario()
    } catch (error) {
      setErro(error.message)
    } finally {
      setSalvando(false)
    }
  }

  function iniciarEdicao(doacao) {
    setIdEdicao(doacao.id_doacao)
    setUsuario(doacao.user_id)
    setCampanha(String(doacao.id_campanha))
    setDataDoacao(doacao.data_doacao)
    setVolume(doacao.volume)
    setStatus(doacao.status)
    setMensagem('')
    setErro('')
  }

  async function excluir(id) {
    if (!window.confirm('Deseja excluir esta doação?')) {
      return
    }

    setMensagem('')
    setErro('')
    setSalvando(true)

    try {
      await excluirDoacao(id)

      await queryClient.invalidateQueries({
        queryKey: ['doacoes']
      })

      if (idEdicao === id) {
        limparFormulario()
      }

      setMensagem('Doação excluída com sucesso!')
    } catch (error) {
      setErro(error.message)
    } finally {
      setSalvando(false)
    }
  }

  return (
    <section className="max-w-6xl mx-auto p-6">

      <h2 className="text-2xl font-bold text-red-700 mb-6">
        Gerenciar doações
      </h2>

      <form
        onSubmit={salvar}
        className="bg-white p-6 rounded-lg shadow mb-6 space-y-4"
      >
        <h3 className="text-xl font-bold text-red-700">
          {idEdicao !== null
            ? 'Editar doação'
            : 'Registrar doação'}
        </h3>

        <div>
          <label className="block mb-1">Doador</label>

          {carregandoUsuarios && (
            <p>Carregando usuários...</p>
          )}

          {erroUsuarios && (
            <p className="text-red-600">
              Erro ao carregar usuários.
            </p>
          )}

          <select
            value={usuario}
            onChange={(event) => setUsuario(event.target.value)}
            className="w-full border p-2 rounded"
            required
          >
            <option value="">Selecione um doador</option>

            {usuarios.map((item) => (
              <option
                key={item.user_id}
                value={item.user_id}
              >
                {item.nome}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1">Campanha</label>

          <select
            value={campanha}
            onChange={(event) => setCampanha(event.target.value)}
            className="w-full border p-2 rounded"
            required
          >
            <option value="">Selecione uma campanha</option>

            {campanhas.map((item) => (
              <option
                key={item.id_campanha}
                value={item.id_campanha}
              >
                {item.nome}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1">
            Data da doação
          </label>

          <input
            type="date"
            value={dataDoacao}
            onChange={(event) => setDataDoacao(event.target.value)}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1">
            Volume (mL)
          </label>

          <input
            type="number"
            min="1"
            value={volume}
            onChange={(event) => setVolume(event.target.value)}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1">Status</label>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="w-full border p-2 rounded"
          >
            <option value="Realizada">Realizada</option>
            <option value="Cancelada">Cancelada</option>
          </select>
        </div>

        <div className="flex gap-3 flex-wrap">

          <button
            type="submit"
            disabled={salvando || carregandoUsuarios || erroUsuarios}
            className="bg-red-700 text-white px-4 py-2 rounded"
          >
            {salvando
              ? 'Salvando...'
              : idEdicao !== null
                ? 'Salvar alterações'
                : 'Registrar doação'}
          </button>

          {idEdicao !== null && (
            <button
              type="button"
              onClick={limparFormulario}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancelar
            </button>
          )}

        </div>
      </form>

      {mensagem && (
        <p className="text-green-600 mb-4">
          {mensagem}
        </p>
      )}

      {erro && (
        <p className="text-red-600 mb-4">
          {erro}
        </p>
      )}

      <h3 className="text-xl font-bold text-red-700 mb-4">
        Doações registradas
      </h3>

      {isLoading && <p>Carregando doações...</p>}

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
          <div
            key={doacao.id_doacao}
            className="bg-white p-4 rounded-lg shadow"
          >
            <h4 className="text-lg font-bold text-red-700">
              {doacao.campanhas?.nome}
            </h4>

            <p>
              Doador: {
                usuarios.find(
                  (item) => item.user_id === doacao.user_id
                )?.nome || 'Usuário não encontrado'
              }
            </p>

            <p>
              Data: {
                doacao.data_doacao.split('-').reverse().join('/')
              }
            </p>

            <p>Volume: {doacao.volume} mL</p>

            <p>Status: {doacao.status}</p>

            <div className="flex gap-3 mt-4">

              <button
                onClick={() => iniciarEdicao(doacao)}
                disabled={salvando}
                className="bg-blue-600 text-white px-3 py-2 rounded"
              >
                Editar
              </button>

              <button
                onClick={() => excluir(doacao.id_doacao)}
                disabled={salvando}
                className="bg-red-700 text-white px-3 py-2 rounded"
              >
                Excluir
              </button>

            </div>
          </div>
        ))}

      </div>
    </section>
  )
}

export default AdminDoacoes