import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import UsuarioContext from '../context/UsuarioContext'

function Menu({ onSair }) {
  const usuario = useContext(UsuarioContext)
  const navigate = useNavigate()

  async function sair() {
    await onSair()
    navigate('/')
  }

  return (
    <nav className="bg-red-800 text-white p-4 flex flex-wrap gap-4 items-center">
      <Link to="/">Início</Link>

      {usuario ? (
        <>
          <Link to="/campanhas">Campanhas</Link>

          {usuario.perfil === 'Administrador' && (
            <Link to="/admin">Administração</Link>
          )}

          <span className="ml-auto">
            Olá, {usuario.nome}
          </span>

          <button
            onClick={sair}
            className="bg-red-600 px-4 py-1 rounded"
          >
            Sair
          </button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/cadastro">Cadastro</Link>
        </>
      )}
    </nav>
  )
}

export default Menu