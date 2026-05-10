import React from 'react';
import { content, images } from '../constants';

const AboutMe = () => {
  return (
    <section id='introduction' className="min-h-screen flex items-center justify-center py-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* left Side - Image */}
          <div className="relative">
            <img 
              src={images.about}
              alt="About Me"
              loading="lazy"
              className="w-3/4 h-125 object-cover rounded-full shadow-2xl"
            />
          </div>

          {/* Right Side - Content */}
          <div className="text-center lg:text-left space-y-6">
            <h2 className="text-5xl lg:text-8xl font-bold" style={{ color: 'var(--color-foreground)' }}>
              {content.about.title}
            </h2>
            
            <p className="text-lg leading-relaxed" >
              {content.about.description}
            </p>
            
            <button 
              onClick={() => window.location.href = '#skills'}
              className="hover:cursor-pointer inline-flex items-center px-8 py-3 font-bold rounded-full transition-colors duration-300 hover:opacity-90"
              style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-background)' }}
            >
              Learn More
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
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

export default AboutMe;
