import Header from './components/Header'
import Dashboard from './components/Dashboard'
import CampanhaCard from './components/CampanhaCard'

function App() {
  return (
    <main>
      <Header />

      <Dashboard />

      <section>
        <h2>Campanhas de doação</h2>

        <CampanhaCard />
        <CampanhaCard />
        <CampanhaCard />
      </section>
    </main>
  )
}

export default App