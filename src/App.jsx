import Header from './components/Header'
import Dashboard from './components/Dashboard'
import CampanhaCard from './components/CampanhaCard'

function App() {
  return (
    <main className="min-h-screen bg-gray-100">
      <Header />

      <Dashboard />

      <section className="p-6">
        <h2 className="mb-4 text-2xl font-bold">
          Campanhas de doação
        </h2>

        <div className="grid gap-4">
          <CampanhaCard />
          <CampanhaCard />
          <CampanhaCard />
        </div>
      </section>
    </main>
  )
}

export default App