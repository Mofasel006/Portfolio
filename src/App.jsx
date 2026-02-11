import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CTA from './components/CTA';
import Footer from './components/Footer';
import SplineBackground from './components/SplineBackground';

function App() {
  return (
    <div className="relative min-h-screen">
      <SplineBackground />
      <div className="relative z-10">
        <Header />
        <main>
          <Home />
          <About />
          <Education />
          <Experience />
          <Skills />
          <Projects />
          <Contact />
          <CTA />
          <Footer />
        </main>
      </div>
      {/* Built with Spline - consistent with first page */}
      <a
        href="https://spline.design"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs text-white/70 backdrop-blur-sm transition-colors hover:border-white/20 hover:text-white hover:bg-black/40"
      >
        <span>Built with Spline</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="opacity-80">
          <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  );
}

export default App;
