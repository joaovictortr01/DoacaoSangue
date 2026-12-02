import { useState } from 'react'
import { Link } from 'react-router-dom'
import supabase from '../services/supabase'

function Cadastro() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function cadastrar(event) {
    event.preventDefault()

    setCarregando(true)
    setErro('')
    setMensagem('')

    const { error } = await supabase.auth.signUp({
      email: email,
      password: senha,
      options: {
        data: {
          nome: nome
        }
      }
    })

    if (error) {
      console.log('Erro no cadastro:', error)
    setErro(error.message)
    } else {
      setMensagem('Cadastro realizado com sucesso!')
      setNome('')
      setEmail('')
      setSenha('')
    }

    setCarregando(false)
  }

  return (
    <section className="max-w-md mx-auto p-6 mt-8 bg-white rounded shadow">
      <h2 className="text-2xl font-bold text-red-700 mb-4">
        Cadastro
      </h2>

      <form onSubmit={cadastrar} className="flex flex-col gap-4">
        <label>Nome</label>

        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="border rounded p-2"
          required
        />

        <label>E-mail</label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border rounded p-2"
          required
        />

        <label>Senha</label>

        <input
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="border rounded p-2"
          minLength={6}
          required
        />

        <button
          type="submit"
          disabled={carregando}
          className="bg-red-700 text-white p-2 rounded"
        >
          {carregando ? 'Cadastrando...' : 'Cadastrar'}
        </button>
      </form>

      {erro && (
        <p className="text-red-600 mt-4">{erro}</p>
      )}

      {mensagem && (
        <p className="text-green-600 mt-4">{mensagem}</p>
      )}

      <p className="mt-4">
        Já possui uma conta?{' '}
        <Link to="/login" className="text-red-700">
          Entrar
        </Link>
      </p>
    </section>
  )
}

export default Cadastro