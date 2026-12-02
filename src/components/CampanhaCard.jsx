function CampanhaCard({ nome, data, tipoSanguineo, status, encerrada }) {
  return (
    <article
      className={`rounded-lg border p-4 shadow ${
        encerrada
          ? 'border-gray-300 bg-gray-100'
          : 'border-green-500 bg-white'
      }`}
    >
      <h2 className="text-lg font-bold">
        {nome}
      </h2>

      <p className="text-gray-600">
        Data: {data}
      </p>

      <p className="text-gray-600">
        Tipo sanguíneo: {tipoSanguineo}
      </p>

      <p className={encerrada
        ? 'font-bold text-gray-600'
        : 'font-bold text-green-600'}>
        Status: {status}
      </p>

      {encerrada && (
        <p className="mt-3 text-sm font-bold text-gray-600">
          Campanha finalizada
        </p>
      )}
    </article>
  )
}

export default CampanhaCard