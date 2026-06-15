import { useState, useEffect } from 'react'

interface Vehicle {
  id: number
  make: string
  model: string
  year: number
  type: string
}

function App() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])

  useEffect(() => {
    fetch('http://localhost:5271/vehicles')
      .then(response => response.json())
      .then(data => setVehicles(data))
  }, [])

  return (
    <div>
      <h1>My Vehicles</h1>
      <ul>
        {vehicles.map(vehicle => (
          <li key={vehicle.id}>
            {vehicle.year} {vehicle.make} {vehicle.model} ({vehicle.type})
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App