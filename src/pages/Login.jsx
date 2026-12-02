import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import supabase from '../services/supabase'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  const navigate = useNavigate()

  async function entrar(event) {
    event.preventDefault()

    setCarregando(true)
    setErro('')

    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: senha
    })

    if (error) {
      console.log('Erro no login:', error)
    setErro(error.message)
    } else {
      navigate('/')
    }

    setCarregando(false)
  }

  return (
    <section className="max-w-md mx-auto p-6 mt-8 bg-white rounded shadow">
      <h2 className="text-2xl font-bold text-red-700 mb-4">
        Login
      </h2>

      <form onSubmit={entrar} className="flex flex-col gap-4">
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
          required
        />

        <button
          type="submit"
          disabled={carregando}
          className="bg-red-700 text-white p-2 rounded"
        >
          {carregando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      {erro && (
        <p className="text-red-600 mt-4">{erro}</p>
      )}

      <p className="mt-4">
        Não possui uma conta?{' '}
        <Link to="/cadastro" className="text-red-700">
          Cadastre-se
        </Link>
      </p>
    </section>
  )
}

export default Login