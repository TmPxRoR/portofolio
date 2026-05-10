import React from 'react';
import { content, images } from '../constants';

const ThankYou = () => {
  return (
    <section className="min-h-screen flex items-center justify-center py-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="text-center lg:text-left space-y-6">
            <h2 className="text-5xl lg:text-6xl font-bold" style={{ color: 'var(--color-foreground)' }}>
              {content.thankYou.title}
            </h2>
            
            <div className="text-4xl font-script italic" style={{ color: 'var(--color-primary)' }}>
              {content.thankYou.subtitle}
            </div>
            
            <p className="text-lg leading-relaxed" style={{ color: 'var(--color-foreground)' }}>
              {content.thankYou.description}
            </p>
            
            {/* Footer Icons */}
            <div className="flex space-x-4 justify-center lg:justify-start">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }}></div>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }}></div>
            </div>
          </div>
          
          {/* Right Side - Image */}
          <div className="relative">
            <img 
              src={images.thankYou}
              alt="Thank You"
              loading="lazy"
              className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThankYou;
