import { useState } from 'react'
import Navbar from './components/NavBar'
import ItemListContainer from './components/ItemListContainer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gray-50 ">
      <Navbar />
      <ItemListContainer title="Bienvenidos a nuestra tienda" />
    </div>
  )
}

export default App

