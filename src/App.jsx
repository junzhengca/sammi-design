import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Cluttr from './pages/Cluttr'

function App() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-[#F3F3F3]">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/cluttr" element={<Cluttr />} />
      </Routes>
    </div>
  )
}

export default App
