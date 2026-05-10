import React from 'react';
import { content, images } from '../constants';

const Education = () => {
  return (
    <section id='skills' className="min-h-screen flex items-center justify-center py-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="container mx-auto px-6">
        <div className='flex flex-col lg:flex-row items-center justify-center w-full gap-20'>
          <h2 className="text-5xl mb-10 lg:mb-0 lg:text-9xl font-bold" style={{ color: 'var(--color-foreground)' }}>
            {content.education.title}
          </h2>
          <div className="w-full">
            <img 
                src={images.education}
                alt="Education"
                loading="lazy"
                className="h-54 w-full lg:w-3/4 object-cover object-bottom rounded-full shadow-2xl"
              />
          </div>
        </div>
        {/* Education Items */}
        <div className="space-y-8 grid mt-20 grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {content.education.items.map((item, index) => (
            <div key={index} className="pl-6" style={{ borderLeft: '2px solid var(--color-primary)' }}>
              <h3 className="text-2xl font-bold mb-1" style={{ color: 'var(--color-primary)' }}>
                {item.year}
              </h3>
              <h4 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-foreground)' }}>
                {item.school}
              </h4>
              <p className="leading-relaxed" style={{ color: 'var(--color-foreground)' }}>
                {item.description}
              </p>
            </div>
          ))}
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

export default Education;
