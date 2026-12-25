import { HashRouter, Routes, Route, Link } from 'react-router-dom'
import { Home } from './pages/Home'
import { Research } from './pages/Research'

import './styles/Globals.css'
import './styles/Site.css'

function NotFound() {
  return (
    <main className="section container">
      <h1>Page not found</h1>
      <Link to="/">Return home</Link>
    </main>
  )
}

function App() {
  return (
    <HashRouter>
      <Routes>
        {/* The whole site is a single scrolling page */}
        <Route path="/" element={<Home />} />
        {/* The Monthly Alzheimer's Research page */}
        <Route path="/research" element={<Research />} />
        {/* Section links like #/events also land on the home page */}
        <Route path="/:section" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </HashRouter>
  )
}

export default App
