import React from 'react';
import Navbar from './components/ui/Navbar';
import Hero from './components/ui/Hero';
import About from './components/ui/About';
import Skills from './components/ui/Skills';
import Projects from './components/ui/Projects';
import Contact from './components/ui/Contact';
import Footer from './components/ui/Footer';

function App() {
  return (
    <main className="relative bg-[#0a0a0a] min-h-screen text-white overflow-x-hidden scroll-smooth">
      {/* 1. Header Navigation */}
      <Navbar />
      
      {/* 2. Page Sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      
      {/* 3. Footer */}
      <Footer />
    </main>
  );
}

export default App;
