import { useContext } from 'react'
import { Link } from 'react-router-dom'
import UsuarioContext from '../context/UsuarioContext'

function Menu({ onSair }) {
  const usuario = useContext(UsuarioContext)

  return (
    <nav className="flex flex-wrap items-center gap-4 bg-red-900 p-4 text-white">
      <Link to="/">
        Início
      </Link>

      {usuario && (
        <Link to="/campanhas">
          Campanhas
        </Link>
      )}

      {usuario && usuario.perfil === 'Administrador' && (
        <Link to="/admin">
          Administração
        </Link>
      )}

      {!usuario && (
        <Link to="/login">
          Entrar
        </Link>
      )}

      {usuario && (
        <button
          onClick={onSair}
          className="rounded bg-white px-3 py-1 font-bold text-red-900"
        >
          Sair
        </button>
      )}
    </nav>
  )
}

export default Menu