import { useEffect } from 'react'
import './App.css'
import Nav from './Components/Navbar'
import Hero from './Components/Hero'
import Banner from './Components/Skillsbanner'
import Projects from './Components/Projects'
import About from './Components/About'
import Footer from './Components/Footer'
import BottomNav from './Components/BottomNav'
import './mobile.css'

function App() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.12 })
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="App">
      <div className="container">
        <Nav />
        <Hero />
        <Banner />
        <Projects />
        <About />
        <Footer/>
      </div>
      <BottomNav />
    </div>
  )
}

export default App
