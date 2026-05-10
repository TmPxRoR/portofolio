import React from 'react';
import { content, images } from '../constants';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ backgroundColor: 'var(--color-background)' }}>
      {/* Background Text - Massive PORTFOLIO */}
      <div className="absolute inset-0 flex items-center justify-center z-0">
        <h1 className="text-8xl md:text-[284px] font-bold select-none font-anton uppercase tracking-wider">
          {content.hero.title}
        </h1>
      </div>

      <div className="hidden md:flex absolute inset-0 top-80 items-center justify-between max-w-5xl mx-auto z-0">
        <div className="mt-8 mb-4">
            <p className="text-lg md:text-xl font-light" style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-body)' }}>
              {content.hero.description}
            </p>
          </div>
          
          {/* Presented By */}
          <div className="text-sm" style={{ color: '#9CA3AF' }}>
            <p>{content.hero.presentedBy}</p>
          </div>
      </div>
      
      {/* Main Content - Person Image and Text */}
      <div className="relative z-10 top-12 flex flex-col items-center justify-center h-screen">
        {/* Creative Text - Script Font */}
        <div className="mb-8 -rotate-12">
          <span className="text-4xl md:text-6xl font-dancing-script italic" style={{ color: 'var(--color-primary)' }}>
            {content.hero.subtitle}
          </span>
        </div>
        
        {/* Person Image - Positioned on top */}
        <div className="relative">
          <img 
            src={images.hero}
            alt="Hero"
            loading="eager"
            className="w-80 h-80 md:w-[540px] md:h-[540px] object-cover"
          />
        </div>
      </div>
      
      {/* Footer Icons */}
      <div className="absolute bottom-8 left-8 flex space-x-4">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }}></div>
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }}></div>
      </div>
    </section>
  );
};

export default Hero;
