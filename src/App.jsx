import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home/Home"
import Footer from "./components/Footer/Footer"

function App() {
  return (
    <>
      <div className="app-container">
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </>
  )
}

export default App