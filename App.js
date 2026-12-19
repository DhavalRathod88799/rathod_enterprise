import React from 'react';
import './App.css';
import { BrowserRouter } from 'react-router-dom';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Intro } from './components/Intro';
import { About } from './components/About';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Clients } from './components/Clients';
import { Brands } from './components/Brands';
import { Team } from './components/Team';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <Hero />
        <Intro />
        <About />
        <Services />
        <Projects />
        <Clients />
        <Brands />
        <Team />
        <Contact />
        <Footer />
        <Toaster />
      </div>
    </BrowserRouter>
  );
}

export default App;