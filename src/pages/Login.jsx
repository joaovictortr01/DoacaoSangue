import { useNavigate } from 'react-router-dom'
import FormCadastro from '../components/FormCadastro'

function Login({ onLogin }) {
  const navigate = useNavigate()

  function entrar(formulario) {
    onLogin(formulario)
    navigate('/campanhas')
  }

  return (
    <section className="mx-auto max-w-lg p-6">
      <FormCadastro onSalvar={entrar} />
    </section>
  )
}

export default Login