import { ToastContainer } from "react-toastify"
import About from "./sections/About"
import Contact from "./sections/Contact"
import Footer from "./sections/Footer"
import Hero from "./sections/Hero"
import MiniProjects from "./sections/MiniProjects"
import Navbar from "./sections/Navbar"
import Projects from "./sections/Projects"
import TechStack from "./sections/TechStack"

const App = () => {
  return (
    <div>
      <ToastContainer />
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <MiniProjects />
      <Contact />
      <Footer />
    </div>
  )
}

export default App