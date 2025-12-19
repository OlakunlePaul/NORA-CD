import React from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { About } from './components/About';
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
      
      <footer id="contact" className="py-24 flex flex-col items-center justify-center bg-black text-zinc-600 text-xs tracking-widest uppercase">
        <div className="mb-4">
            <a href="mailto:hello@noir.studio" className="text-2xl text-white font-sans hover:italic transition-all">hello@noir.studio</a>
        </div>
        <p>&copy; 2024 NOIR STUDIO. All Rights Reserved.</p>
      </footer>
      
      <Concierge />
    </main>
  );
}

export default App;