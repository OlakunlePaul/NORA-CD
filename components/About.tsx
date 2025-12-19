import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="w-full py-32 px-4 md:px-12 bg-zinc-950 text-white border-t border-zinc-900">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16">
        <div className="md:w-1/3">
          <h2 className="font-serif italic text-4xl md:text-5xl text-zinc-400">Philosophy</h2>
        </div>
        <div className="md:w-2/3 space-y-12">
          <p className="text-2xl md:text-4xl font-sans font-light leading-tight">
            We operate at the intersection of <span className="text-zinc-500">cinema</span> and <span className="text-zinc-500">interactive design</span>. 
            Our work is not just seen, but felt—creating visceral digital experiences for luxury fashion houses and forward-thinking cultural institutions.
          </p>
          
          <div className="grid grid-cols-2 gap-8 text-sm uppercase tracking-widest text-zinc-500">
            <div>
              <h4 className="text-white mb-4 border-b border-zinc-800 pb-2">Services</h4>
              <ul className="space-y-2">
                <li>Art Direction</li>
                <li>3D Motion Design</li>
                <li>Creative Coding</li>
                <li>Experience Design</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white mb-4 border-b border-zinc-800 pb-2">Clients</h4>
              <ul className="space-y-2">
                <li>Haute Couture</li>
                <li>Tech Giants</li>
                <li>Museums</li>
                <li>Automotive</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};