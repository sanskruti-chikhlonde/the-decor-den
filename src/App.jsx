import { BrowserRouter, Routes, Route } from 'react-router-dom'

import House from './pages/House'
import Spaces from './pages/Spaces'
import Objects from './pages/Objects'
import TheSetup from './pages/TheSetup'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<House />} />
        <Route path="/spaces" element={<Spaces />} />
        <Route path="/objects" element={<Objects />} />
        <Route path="/the-setup" element={<TheSetup />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App