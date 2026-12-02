import { useEffect, useState } from 'react'

function FormCadastro({ onSalvar }) {
  const [formulario, setFormulario] = useState({
    nome: '',
    email: '',
    perfil: 'Usuário comum',
  })

  const [mensagem, setMensagem] = useState('')

    useEffect(() => {
    console.log('Formulário carregado')
}, [])

    useEffect(() => {
    console.log(`Perfil selecionado: ${formulario.perfil}`)
}, [formulario.perfil])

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
    setMensagem('Dados salvos com sucesso!')

    setFormulario({
      nome: '',
      email: '',
      perfil: 'Usuário comum',
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg bg-white p-6 shadow"
    >
      <h2 className="mb-4 text-2xl font-bold">
        Cadastro de usuário
      </h2>

      <label className="block font-bold">
        Nome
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
        E-mail
      </label>

      <input
        type="email"
        name="email"
        value={formulario.email}
        onChange={handleChange}
        required
        className="mt-2 w-full rounded-lg border border-gray-300 p-3"
      />

      <label className="mt-4 block font-bold">
        Perfil
      </label>

      <select
        name="perfil"
        value={formulario.perfil}
        onChange={handleChange}
        className="mt-2 w-full rounded-lg border border-gray-300 p-3"
      >
        <option value="Usuário comum">
          Usuário comum
        </option>

        <option value="Administrador">
          Administrador
        </option>
      </select>

      <button
        type="submit"
        className="mt-5 rounded-lg bg-red-800 px-4 py-2 font-bold text-white"
      >
        Salvar
      </button>

      {mensagem && (
        <p className="mt-4 rounded-lg bg-green-100 p-3 font-bold text-green-700">
          {mensagem}
        </p>
      )}
    </form>
  )
}

export default FormCadastro