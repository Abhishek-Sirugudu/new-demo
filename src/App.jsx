import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Oratory from "./components/Ourstory/Ourstory"
import Services from "./components/Services/Services";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer"
export default function App() {
  return (
    <div>
      <Navbar/>
      <Hero />
      <About />
      <Oratory />
      <Services />
      <Contact />
      <Footer />
    </div>
  )
}

