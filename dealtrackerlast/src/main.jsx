import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom/client'

function App() {
  const [deals, setDeals] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  useEffect(() => {
    async function fetchDeals() {
      try {
        const res = await fetch('/.netlify/functions/deals')
        const data = await res.json()
        setDeals(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchDeals()
  }, [])

  const filteredDeals = deals.filter(d =>
    d.title.toLowerCase().includes(search.toLowerCase()) ||
    (d.description || "").toLowerCase().includes(search.toLowerCase()) ||
    d.source.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6 font-sans">
      <h1 className="text-3xl font-bold mb-4">🎮 Game Bundle Tracker</h1>
      <input
        type="text"
        placeholder="Search bundles..."
        className="border rounded px-3 py-2 mb-4 w-full"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      {loading ? <p>Loading deals...</p> : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredDeals.map((deal, idx) => (
            <div key={idx} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
              {deal.image && <img src={deal.image} alt={deal.title} className="w-full h-40 object-cover rounded mb-2" />}
              <h2 className="text-xl font-semibold">{deal.title}</h2>
              <p className="text-sm text-gray-600 mb-2">{deal.description}</p>
              <p className="text-sm">Source: <strong>{deal.source}</strong></p>
              {deal.expires && <p className="text-sm">⏰ Ends: {deal.expires}</p>}
              <a href={deal.link} target="_blank" rel="noreferrer" className="text-blue-600 underline">
                View Bundle
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
