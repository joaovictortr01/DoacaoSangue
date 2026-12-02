function Dashboard({ total, ativas, encerradas }) {
  return (
    <section className="p-6">
      <h2 className="mb-4 text-2xl font-bold">
        Resumo das campanhas
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-lg bg-blue-100 p-4">
          <p className="font-bold">Total</p>
          <p className="text-2xl">{total}</p>
        </div>

        <div className="rounded-lg bg-green-100 p-4">
          <p className="font-bold">Ativas</p>
          <p className="text-2xl">{ativas}</p>
        </div>

        <div className="rounded-lg bg-gray-200 p-4">
          <p className="font-bold">Encerradas</p>
          <p className="text-2xl">{encerradas}</p>
        </div>
      </div>
    </section>
  )
}

export default Dashboard