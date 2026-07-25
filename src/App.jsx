import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home/Home"
import About from "./pages/about/About"
import Footer from "./components/Footer/Footer"
import Header from "./components/Header/Header"
import Contact from "./pages/Contact/Contact"

function App() {
  return (
    <>
      <div className="app-container">
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<><Header page='about'/><About /></>} />
            <Route path="/contact" element={<><Header page='contact'/><Contact /></>} />
          </Routes>
        </main>

        <Footer />
      </div>
    </>
  )
}

export default App