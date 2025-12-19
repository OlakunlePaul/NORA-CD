import React from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Concierge } from './components/Concierge';
import { CustomCursor } from './components/CustomCursor';

function App() {
  return (
    <main className="w-full bg-void min-h-screen relative selection:bg-white selection:text-black">
      <CustomCursor />
      <Navigation />
      <Hero />
      <Work />
      <About />
      <Contact />
      <Concierge />
    </main>
  );
}

export default App;