
import Header from './components/Header'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import Courses from './components/Courses'
import About from './components/About'
import Statistics from './components/Statistics'
import WhyChooseUs from './components/WhyChooseUs'
import Admissions from './components/Admissions'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

import './App.css'

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Highlights />
        <Courses />
        <About />
        <Statistics />
        <WhyChooseUs />
        <Admissions />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
