import { useContext } from 'react'
import UsuarioContext from '../context/UsuarioContext'

function Header() {
  const usuario = useContext(UsuarioContext)

  return (
    <header className="bg-red-800 p-6 text-white">
      <h1 className="text-3xl font-bold">
        HemoVida - Doação de Sangue
      </h1>

      <p className="text-red-100">
        Plataforma de Campanhas e Doações de Sangue
      </p>

      <div className="mt-4">
        {usuario ? (
          <div>
            <p className="font-bold">
              Usuário: {usuario.nome}
            </p>

            <p>
              Perfil: {usuario.perfil}
            </p>
          </div>
        ) : (
          <p>Usuário: Visitante</p>
        )}
      </div>
    </header>
  )
}

export default Header