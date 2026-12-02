import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { buscarLocais } from '../services/locais'
import {
  cadastrarCampanha,
  editarCampanha,
  excluirCampanha
} from '../services/campanhas'

function Admin({ campanhas, isLoading, isError }) {
  const [nome, setNome] = useState('')
  const [dataCampanha, setDataCampanha] = useState('')
  const [tipoSanguineo, setTipoSanguineo] = useState('Todos')
  const [status, setStatus] = useState('Ativa')
  const [local, setLocal] = useState('')
  const [idEdicao, setIdEdicao] = useState(null)

  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')
  const [salvando, setSalvando] = useState(false)

  const queryClient = useQueryClient()

  const {
    data: locais = [],
    isLoading: carregandoLocais,
    isError: erroLocais
  } = useQuery({
    queryKey: ['locais'],
    queryFn: buscarLocais
  })

  function limparFormulario() {
    setNome('')
    setDataCampanha('')
    setTipoSanguineo('Todos')
    setStatus('Ativa')
    setLocal('')
    setIdEdicao(null)
  }

  async function salvar(event) {
    event.preventDefault()

    setSalvando(true)
    setErro('')
    setMensagem('')

    const campanha = {
      nome: nome,
      data_campanha: dataCampanha,
      tipo_sanguineo: tipoSanguineo,
      status: status,
      id_local_coleta: Number(local)
    }

    try {
      if (idEdicao !== null) {
        await editarCampanha(idEdicao, campanha)
        setMensagem('Campanha atualizada com sucesso!')
      } else {
        await cadastrarCampanha(campanha)
        setMensagem('Campanha cadastrada com sucesso!')
      }

      await queryClient.invalidateQueries({
        queryKey: ['campanhas']
      })

      limparFormulario()
    } catch (error) {
      setErro(error.message)
    } finally {
      setSalvando(false)
    }
  }

  function iniciarEdicao(campanha) {
    setIdEdicao(campanha.id_campanha)
    setNome(campanha.nome)
    setDataCampanha(campanha.data_campanha)
    setTipoSanguineo(campanha.tipo_sanguineo)
    setStatus(campanha.status)
    setLocal(String(campanha.id_local_coleta))
    setMensagem('')
    setErro('')
  }

  async function excluir(id) {
    const confirmar = window.confirm(
      'Deseja realmente excluir esta campanha?'
    )

    if (!confirmar) {
      return
    }

    setSalvando(true)
    setErro('')
    setMensagem('')

    try {
      await excluirCampanha(id)

      await queryClient.invalidateQueries({
        queryKey: ['campanhas']
      })

      if (idEdicao === id) {
        limparFormulario()
      }

      setMensagem('Campanha excluída com sucesso!')
    } catch (error) {
      setErro(error.message)
    } finally {
      setSalvando(false)
    }
  }

  return (
    <section className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-red-700 mb-6">
        Painel administrativo
      </h2>

      <form
        onSubmit={salvar}
        className="bg-white p-6 rounded shadow flex flex-col gap-4"
      >
        <h3 className="text-xl font-bold">
          {idEdicao !== null
            ? 'Editar campanha'
            : 'Cadastrar campanha'}
        </h3>

        <label>Nome da campanha</label>

        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="border rounded p-2"
          required
        />

        <label>Data da campanha</label>

        <input
          type="date"
          value={dataCampanha}
          onChange={(e) => setDataCampanha(e.target.value)}
          className="border rounded p-2"
          required
        />

        <label>Tipo sanguíneo</label>

        <select
          value={tipoSanguineo}
          onChange={(e) => setTipoSanguineo(e.target.value)}
          className="border rounded p-2"
        >
          {['Todos', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
            .map((tipo) => (
              <option key={tipo} value={tipo}>
                {tipo}
              </option>
            ))}
        </select>

        <label>Local de coleta</label>

        {carregandoLocais && (
          <p>Carregando locais...</p>
        )}

        {erroLocais && (
          <p className="text-red-600">
            Erro ao carregar locais.
          </p>
        )}

        <select
          value={local}
          onChange={(e) => setLocal(e.target.value)}
          className="border rounded p-2"
          required
        >
          <option value="">Selecione um local</option>

          {locais.map((item) => (
            <option
              key={item.id_local_coleta}
              value={item.id_local_coleta}
            >
              {item.nome}
            </option>
          ))}
        </select>

        <label>Status</label>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border rounded p-2"
        >
          <option value="Ativa">Ativa</option>
          <option value="Encerrada">Encerrada</option>
        </select>

        <button
          type="submit"
          disabled={salvando || carregandoLocais || erroLocais}
          className="bg-red-700 text-white p-2 rounded"
        >
          {salvando
            ? 'Aguarde...'
            : idEdicao !== null
              ? 'Salvar alterações'
              : 'Cadastrar campanha'}
        </button>

        {idEdicao !== null && (
          <button
            type="button"
            onClick={limparFormulario}
            disabled={salvando}
            className="bg-gray-500 text-white p-2 rounded"
          >
            Cancelar edição
          </button>
        )}

        {mensagem && (
          <p className="text-green-600">{mensagem}</p>
        )}

        {erro && (
          <p className="text-red-600">{erro}</p>
        )}
      </form>

      <h3 className="text-xl font-bold mt-8 mb-4">
        Campanhas cadastradas
      </h3>

      {isLoading && <p>Carregando campanhas...</p>}

      {isError && (
        <p className="text-red-600">
          Erro ao carregar campanhas.
        </p>
      )}

      {!isLoading && !isError && campanhas.length === 0 && (
        <p>Nenhuma campanha cadastrada.</p>
      )}

      <div className="flex flex-col gap-4">
        {campanhas.map((campanha) => (
          <article
            key={campanha.id_campanha}
            className="bg-white p-4 rounded shadow"
          >
            <h4 className="font-bold text-red-700">
              {campanha.nome}
            </h4>

            <p>Data: {campanha.data_campanha}</p>
            <p>Tipo sanguíneo: {campanha.tipo_sanguineo}</p>
            <p>Local: {campanha.locais_coletas?.nome}</p>
            <p>Status: {campanha.status}</p>

            <div className="flex gap-2 mt-3">
              <button
                onClick={() => iniciarEdicao(campanha)}
                disabled={salvando}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Editar
              </button>

              <button
                onClick={() => excluir(campanha.id_campanha)}
                disabled={salvando}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Excluir
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Admin