import { Routes, Route } from 'react-router-dom';
import ParticleBackground from './components/ParticleBackground';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import TailoringTracker from './pages/projects/TailoringTracker';
import PetAdoption from './pages/projects/PetAdoption';
import DecisionApp from './pages/projects/DecisionApp';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <ParticleBackground />
      <CustomCursor />
      <main className="flex-grow relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/tailoring-tracker" element={<TailoringTracker />} />
          <Route path="/projects/pet-adoption" element={<PetAdoption />} />
          <Route path="/projects/decision-app" element={<DecisionApp />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
