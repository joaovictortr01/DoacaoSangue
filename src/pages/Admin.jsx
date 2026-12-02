import FormCampanha from '../components/FormCampanha'

function Admin({ onSalvar }) {
  return (
    <section className="p-6">
      <h2 className="mb-4 text-2xl font-bold">
        Área administrativa
      </h2>

      <p className="mb-4 text-gray-600">
        Gerenciamento de campanhas de doação de sangue.
      </p>

      <FormCampanha onSalvar={onSalvar} />
    </section>
  )
}

export default Admin