import Navbar from './components/Navbar';
import Hero from './components/hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/contacts';
function App() {
  return (
    <div className="bg-primary min-h-screen text-white font-sans selection:bg-accent selection:text-primary">
      <Navbar />
      <Hero />
      <Skills/>
      <Projects />
      <Contact/>
      
      <footer className="py-8 text-center text-gray-500 text-sm">
        <p>© 2025. Built with React & Vite.</p>
      </footer>
    </div>
  );
}

export default App;
