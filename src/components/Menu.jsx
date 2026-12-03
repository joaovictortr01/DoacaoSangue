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
    <nav className="bg-red-800 text-white p-4">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-4">

        <Link to="/">Início</Link>

        {usuario ? (
          <>
            <Link to="/campanhas">Campanhas</Link>

            {usuario.perfil === 'Usuário comum' && (
              <>
                <Link to="/agendamentos">
                  Meus agendamentos
                </Link>

                <Link to="/minhas-doacoes">
                  Minhas doações
                </Link>
              </>
            )}

            {usuario.perfil === 'Administrador' && (
              <>
                <Link to="/admin">
                  Gerenciar campanhas
                </Link>

                <Link to="/admin/agendamentos">
                  Gerenciar agendamentos
                </Link>

                <Link to="/admin/doacoes">
                  Gerenciar doações
                </Link>
              </>
            )}

            <span>Olá, {usuario.nome}</span>

            <button
              onClick={sair}
              className="bg-white text-red-800 px-3 py-1 rounded"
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
      </div>
    </nav>
  )
}

export default Menu