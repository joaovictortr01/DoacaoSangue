import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Menu from './components/Menu'
import RotaProtegida from './components/RotaProtegida'
import UsuarioContext from './context/UsuarioContext'
import Home from './pages/Home'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Campanhas from './pages/Campanhas'
import Admin from './pages/Admin'
import supabase from './services/supabase'

const campanhasIniciais = [
  {
    id: 1,
    nome: 'Doe Sangue, Doe Vida',
    data: '10/12/2026',
    tipoSanguineo: 'Todos',
    status: 'Ativa',
    encerrada: false
  },
  {
    id: 2,
    nome: 'Campanha Solidária',
    data: '15/12/2026',
    tipoSanguineo: 'O+',
    status: 'Ativa',
    encerrada: false
  },
  {
    id: 3,
    nome: 'Doe Esperança',
    data: '01/12/2026',
    tipoSanguineo: 'A+',
    status: 'Encerrada',
    encerrada: true
  },
  {
    id: 4,
    nome: 'Sangue que Salva',
    data: '25/11/2026',
    tipoSanguineo: 'B+',
    status: 'Encerrada',
    encerrada: true
  }
]

function App() {
  const [usuarioAtual, setUsuarioAtual] = useState(null)
  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [campanhas, setCampanhas] = useState(campanhasIniciais)

  useEffect(() => {
  const { data } = supabase.auth.onAuthStateChange(
    (evento, novaSessao) => {
      setSessao(novaSessao)

      if (novaSessao) {
        setCarregando(true)
      } else {
        setUsuarioAtual(null)
        setCarregando(false)
      }
    }
  )

  useEffect(() => {
  async function testarPermissao() {
    const { data, error } = await supabase
      .from('campanhas')
      .update({ nome: 'Doe Sangue, Doe Vida' })
      .eq('id_campanha', 1)
      .select()

    console.log('Teste de permissão:', data, error)
  }

  if (usuarioAtual?.perfil === 'Usuário comum') {
    testarPermissao()
  }
}, [usuarioAtual])

  return () => {
    data.subscription.unsubscribe()
  }
}, [])

  useEffect(() => {
    let ativo = true

    async function carregarUsuario() {
      setErro('')

      if (!sessao) {
        setUsuarioAtual(null)
        setCarregando(false)
        return
      }

      const { data, error } = await supabase
        .from('perfis')
        .select('*')
        .eq('user_id', sessao.user.id)
        .single()

      if (!ativo) {
        return
      }

      if (error) {
        console.log('Erro no perfil:', error)
        setUsuarioAtual(null)
        setErro(error.message)
      } else {
        setUsuarioAtual({
          ...data,
          email: sessao.user.email
        })
      }

      setCarregando(false)
    }

    carregarUsuario()

    return () => {
      ativo = false
    }
  }, [sessao])

  function cadastrarCampanha(formulario) {
    const novaCampanha = {
      id: campanhas.length + 1,
      ...formulario,
      encerrada: formulario.status === 'Encerrada'
    }

    setCampanhas([
      ...campanhas,
      novaCampanha
    ])
  }

  async function sair() {
    const { error } = await supabase.auth.signOut()

    if (error) {
      setErro('Não foi possível sair da conta.')
    }
  }

  return (
    <UsuarioContext.Provider value={usuarioAtual}>
      <main className="min-h-screen bg-gray-100">
        <Header />

        {erro && (
          <p className="text-red-600 text-center p-4">
            {erro}
          </p>
        )}

        {carregando ? (
          <p className="text-center p-6">
            Carregando...
          </p>
        ) : (
          <>
            <Menu onSair={sair} />

            <Routes>
              <Route
                path="/"
                element={<Home campanhas={campanhas} />}
              />

              <Route
                path="/login"
                element={<Login />}
              />

              <Route
                path="/cadastro"
                element={<Cadastro />}
              />

              <Route
                path="/campanhas"
                element={
                  <RotaProtegida>
                    <Campanhas campanhas={campanhas} />
                  </RotaProtegida>
                }
              />

              <Route
                path="/admin"
                element={
                  <RotaProtegida perfil="Administrador">
                    <Admin onSalvar={cadastrarCampanha} />
                  </RotaProtegida>
                }
              />
            </Routes>
          </>
        )}
      </main>
    </UsuarioContext.Provider>
  )
}

export default App