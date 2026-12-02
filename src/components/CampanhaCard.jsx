function CampanhaCard({ campanha }) {
  return (
    <article className="bg-white rounded shadow p-5">
      <h3 className="text-xl font-bold text-red-700 mb-3">
        {campanha.nome}
      </h3>

      <p>
        Data: {campanha.data_campanha.split('-').reverse().join('/')}
      </p>

      <p>
        Tipo sanguíneo: {campanha.tipo_sanguineo}
      </p>

      <p>
        Local: {campanha.locais_coletas?.nome}
      </p>

      <p className={
        campanha.status === 'Ativa'
          ? 'text-green-600 font-bold mt-3'
          : 'text-gray-500 font-bold mt-3'
      }>
        {campanha.status}
      </p>
    </article>
  )
}

export default CampanhaCard