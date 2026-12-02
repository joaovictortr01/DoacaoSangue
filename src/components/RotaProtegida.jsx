import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import UsuarioContext from '../context/UsuarioContext'

function RotaProtegida({ children, perfil }) {
  const usuario = useContext(UsuarioContext)

  if (!usuario) {
    return <Navigate to="/login" />
  }

  if (perfil && usuario.perfil !== perfil) {
    return <Navigate to="/" />
  }

  return children
}

export default RotaProtegida