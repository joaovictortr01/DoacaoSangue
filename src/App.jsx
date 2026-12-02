import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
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
import { buscarCampanhas } from './services/campanhas'

function App() {
  const [usuarioAtual, setUsuarioAtual] = useState(null)
  const [sessao, setSessao] = useState(undefined)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const {
    data: campanhas = [],
    isLoading,
    isError
  } = useQuery({
    queryKey: ['campanhas'],
    queryFn: buscarCampanhas
  })

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange(
      (evento, novaSessao) => {
        setSessao(novaSessao)
      }
    )

    return () => {
      data.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    let ativo = true

    async function carregarUsuario() {
      if (sessao === undefined) {
        return
      }

      setErro('')

      if (!sessao) {
        setUsuarioAtual(null)
        setCarregando(false)
        return
      }

      setCarregando(true)

      const { data, error } = await supabase
        .from('perfis')
        .select('*')
        .eq('user_id', sessao.user.id)
        .single()

      if (!ativo) {
        return
      }

      if (error) {
        setUsuarioAtual(null)
        setErro('Não foi possível carregar o perfil.')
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
                element={
                  <Home
                    campanhas={campanhas}
                    isLoading={isLoading}
                    isError={isError}
                  />
                }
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
                    <Campanhas
                      campanhas={campanhas}
                      isLoading={isLoading}
                      isError={isError}
                    />
                  </RotaProtegida>
                }
              />

              <Route
                path="/admin"
                element={
                  <RotaProtegida perfil="Administrador">
                    <Admin
                      campanhas={campanhas}
                      isLoading={isLoading}
                      isError={isError}
                    />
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