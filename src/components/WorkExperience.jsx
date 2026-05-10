import React from 'react';
import { content, images } from '../constants';

const WorkExperience = () => {
  return (
    <section className="min-h-screen flex items-center justify-center py-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Content */}
          <div>
            <h2 className="text-5xl lg:text-6xl font-bold mb-12" style={{ color: 'var(--color-foreground)' }}>
              {content.workExperience.title}
            </h2>
            
            {/* Work Items */}
            <div className="space-y-8">
              {content.workExperience.items.map((item, index) => (
                <div key={index} className="pl-6" style={{ borderLeft: '2px solid var(--color-primary)' }}>
                  <h3 className="text-2xl font-bold mb-1" style={{ color: 'var(--color-primary)' }}>
                    {item.year}
                  </h3>
                  <h4 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-foreground)' }}>
                    {item.company}
                  </h4>
                  <p className="leading-relaxed" style={{ color: 'var(--color-foreground)' }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Side - Images */}
          <div className="space-y-6">
            <img 
              src={images.work1}
              alt="Work Experience 1"
              loading="lazy"
              className="w-full h-64 object-cover rounded-3xl shadow-2xl"
            />
            <img 
              src={images.work2}
              alt="Work Experience 2"
              loading="lazy"
              className="w-full h-64 object-cover rounded-3xl shadow-2xl"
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

export default WorkExperience;
