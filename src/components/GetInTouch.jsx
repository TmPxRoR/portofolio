import React from 'react';
import { content, images } from '../constants';

const GetInTouch = () => {
  return (
    <section id='contact' className="min-h-screen flex items-center justify-center py-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div>
            <h2 className="text-5xl lg:text-6xl font-bold mb-8" style={{ color: 'var(--color-foreground)' }}>
              {content.getInTouch.title}
            </h2>
            
            <p className="text-lg leading-relaxed mb-12" style={{ color: 'var(--color-foreground)' }}>
              {content.getInTouch.description}
            </p>
            
            {/* Contact Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {content.getInTouch.contact.map((item, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 rounded-2xl transition-colors duration-300" style={{ backgroundColor: 'var(--color-background)', border: '1px solid var(--color-primary)' }}>
                  <div className="text-3xl" style={{ color: 'var(--color-primary)' }}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm" style={{ color: 'var(--color-foreground)', opacity: 0.7 }}>{item.label}</p>
                    <p className="font-medium" style={{ color: 'var(--color-foreground)' }}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Side - Image */}
          <div className="relative">
            <img 
              src={images.getInTouch}
              alt="Get In Touch"
              loading="lazy"
              className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
            />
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

export default GetInTouch;
