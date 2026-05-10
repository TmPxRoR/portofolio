import React from 'react';
import { content, images } from '../constants';

const Introduction = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">  
          {/* Left Side - Content */}
          <div className="text-center lg:text-left space-y-6 max-w-xl">
            <h2 className="text-5xl lg:text-8xl font-bold" style={{ color: 'var(--color-foreground)' }}>
              {content.intro.title}
            </h2>
            
            <p className="text-lg leading-relaxed" style={{ color: 'var(--color-foreground)' }}>
              {content.intro.description}
            </p>
            
            <button 
              onClick={() => window.location.href = '#introduction'}
              className="hover:cursor-pointer inline-flex items-center px-8 py-3 font-bold rounded-full transition-colors duration-300 hover:opacity-90"
              style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-background)' }}
            >
              Learn More
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>

          {/* Right Side - Images */}
          <div className="flex flex-col lg:flex-row justify-between gap-6">
            <div className="relative">
              <img 
                src={images.intro1}
                alt="Introduction 1"
                loading="lazy"
                className="w-90 h-96 object-cover rounded-3xl shadow-2xl"
              />
            </div>
            <div className="relative">
              <img 
                src={images.intro2}
                alt="Introduction 2"
                loading="lazy"
                className="w-90 h-96 object-cover rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
        
        {/* Footer Elements */}
        <div className="flex justify-between items-center mt-20">
          <div className="flex space-x-4">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }}></div>
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
