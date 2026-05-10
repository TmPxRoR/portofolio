import React from 'react';
import { content, images } from '../constants';

const LatestProject = () => {
  return (
    <section className="min-h-screen flex items-center justify-center py-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Left Side - Title */}
          <div className="lg:col-span-3">
            <h2 className="text-5xl lg:text-6xl font-bold mb-8" style={{ color: 'var(--color-foreground)' }}>
              {content.latestProject.title}
            </h2>
            
            {/* 4 Collapse Images Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="group relative overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  src={images.latest1}
                  alt="Latest Project 1"
                  loading="lazy"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="group relative overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  src={images.latest2}
                  alt="Latest Project 2"
                  loading="lazy"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="group relative overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  src={images.latest3}
                  alt="Latest Project 3"
                  loading="lazy"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="group relative overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  src={images.latest4}
                  alt="Latest Project 4"
                  loading="lazy"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          </div>
          
          {/* Right Side - Project Details */}
          <div className="lg:col-span-2 space-y-8">
            {content.latestProject.projects.map((project, index) => (
              <div key={index} className="pl-6" style={{ borderLeft: '2px solid var(--color-primary)' }}>
                <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--color-primary)' }}>
                  {project.title}
                </h3>
                <p className="leading-relaxed" style={{ color: 'var(--color-foreground)' }}>
                  {project.description}
                </p>
              </div>
            ))}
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

export default LatestProject;
