import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from '/src/pages/LandingPage'
import Discover from '/src/pages/Discover'  

function App() {
  return (
    <div className="bg-gradient-to-tr from-pink-300/75 via-indigo-600/75 to-blue-600/75 min-h-screen">
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/discover" element={<Discover />} />
        </Routes>
      </Router>
    </div>
  )

}

export default App
