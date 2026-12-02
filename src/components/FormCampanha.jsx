import { useState } from 'react'

function FormCampanha({ onSalvar }) {
  const [formulario, setFormulario] = useState({
    nome: '',
    data: '',
    tipoSanguineo: 'Todos',
    status: 'Ativa',
  })

  const [mensagem, setMensagem] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormulario({
      ...formulario,
      [name]: value,
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    onSalvar(formulario)
    setMensagem('Campanha cadastrada com sucesso!')

    setFormulario({
      nome: '',
      data: '',
      tipoSanguineo: 'Todos',
      status: 'Ativa',
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg bg-white p-6 shadow"
    >
      <h2 className="mb-4 text-2xl font-bold">
        Cadastro de campanha
      </h2>

      <label className="block font-bold">
        Nome da campanha
      </label>

      <input
        type="text"
        name="nome"
        value={formulario.nome}
        onChange={handleChange}
        required
        className="mt-2 w-full rounded-lg border border-gray-300 p-3"
      />

      <label className="mt-4 block font-bold">
        Data da campanha
      </label>

      <input
        type="date"
        name="data"
        value={formulario.data}
        onChange={handleChange}
        required
        className="mt-2 w-full rounded-lg border border-gray-300 p-3"
      />

      <label className="mt-4 block font-bold">
        Tipo sanguíneo
      </label>

      <select
        name="tipoSanguineo"
        value={formulario.tipoSanguineo}
        onChange={handleChange}
        className="mt-2 w-full rounded-lg border border-gray-300 p-3"
      >
        <option value="Todos">Todos</option>
        <option value="A+">A+</option>
        <option value="A-">A-</option>
        <option value="B+">B+</option>
        <option value="B-">B-</option>
        <option value="AB+">AB+</option>
        <option value="AB-">AB-</option>
        <option value="O+">O+</option>
        <option value="O-">O-</option>
      </select>

      <label className="mt-4 block font-bold">
        Status
      </label>

      <select
        name="status"
        value={formulario.status}
        onChange={handleChange}
        className="mt-2 w-full rounded-lg border border-gray-300 p-3"
      >
        <option value="Ativa">Ativa</option>
        <option value="Encerrada">Encerrada</option>
      </select>

      <button
        type="submit"
        className="mt-5 rounded-lg bg-red-800 px-4 py-2 font-bold text-white"
      >
        Cadastrar campanha
      </button>

      {mensagem && (
        <p className="mt-4 rounded-lg bg-green-100 p-3 font-bold text-green-700">
          {mensagem}
        </p>
      )}
    </form>
  )
}

export default FormCampanha