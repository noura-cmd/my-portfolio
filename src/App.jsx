import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1200, 
      once: true,    
      mirror: false,
    });
  }, []);

  return (
    <div className="text-text-light font-sans relative">
      <Navbar />
      <main className="pt-20"> 

        <section id="hero" className="min-h-screen flex items-center justify-center relative">
          <Hero />
        </section>
        
        <section id="projects" className="min-h-screen flex items-center justify-center py-16 ">
          <Projects />
        </section>
        
        <section id="skills" className="min-h-screen flex items-center justify-center py-16 ">
          <Skills />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;