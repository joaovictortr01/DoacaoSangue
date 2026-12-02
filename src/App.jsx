import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Menu from './components/Menu'
import RotaProtegida from './components/RotaProtegida'
import UsuarioContext from './context/UsuarioContext'
import Home from './pages/Home'
import Login from './pages/Login'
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
  },
]

function App() {
  const [usuarioAtual, setUsuarioAtual] = useState(null)

  const [campanhas, setCampanhas] = useState(campanhasIniciais)

  useEffect(() => {
  async function testarConexao() {
    const { data, error } = await supabase
      .from('campanhas')
      .select('*')

    if (error) {
      console.log('Erro na consulta:', error)
    } else {
      console.log('Campanhas do Supabase:', data)
    }
  }

  testarConexao()
}, [])

  function cadastrarCampanha(formulario) {
    const novaCampanha = {
      id: campanhas.length + 1,
      ...formulario,
      encerrada: formulario.status === 'Encerrada',
    }

    setCampanhas([
      ...campanhas,
      novaCampanha,
    ])
  }

  function sair() {
    setUsuarioAtual(null)
  }

  return (
    <UsuarioContext.Provider value={usuarioAtual}>
      <main className="min-h-screen bg-gray-100">
        <Header />

        <Menu onSair={sair} />

        <Routes>
          <Route
            path="/"
            element={<Home campanhas={campanhas} />}
          />

          <Route
            path="/login"
            element={<Login onLogin={setUsuarioAtual} />}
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
      </main>
    </UsuarioContext.Provider>
  )
}

export default App