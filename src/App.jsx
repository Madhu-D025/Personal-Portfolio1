import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import SEOHead from './components/shared/SEOHead';
import { PERSONAL_DATA } from './data/personal';

import Home from './sections/Home';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';

export default function App() {
  return (
    <div className="app-container">
      <SEOHead 
        title={PERSONAL_DATA.name}
        description={PERSONAL_DATA.tagline}
      />
      
      <Navbar />
      
      <main>
        <Home />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      
      <Footer />
      <ScrollToTop />
    </div>
  );
}
