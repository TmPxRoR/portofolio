import React from 'react';
import { content, images } from '../constants';

const ProjectPortfolio = () => {
  return (
    <section className="min-h-screen flex items-center justify-center py-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          {/* Left Side - Title */}
          <div>
            <h2 className="text-5xl lg:text-6xl font-bold" style={{ color: 'var(--color-foreground)' }}>
              {content.projectPortfolio.title}
            </h2>
          </div>
          
          {/* Right Side - Description */}
          <div>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--color-foreground)' }}>
              {content.projectPortfolio.description}
            </p>
          </div>
        </div>
        
        {/* Project Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 place-items-center">
          <div className="group relative overflow-hidden rounded-3xl shadow-2xl">
            <img 
              src={images.project1}
              alt="Project 1"
              loading="lazy"
              className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          
          <div className="group relative overflow-hidden rounded-3xl shadow-2xl">
            <img 
              src={images.project2}
              alt="Project 2"
              loading="lazy"
              className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          
          <div className="group relative overflow-hidden rounded-3xl shadow-2xl">
            <img 
              src={images.project3}
              alt="Project 3"
              loading="lazy"
              className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          <div className="group relative overflow-hidden rounded-3xl shadow-2xl">
            <img 
              src={images.project4}
              alt="Project 4"
              loading="lazy"
              className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          <div className="group relative overflow-hidden rounded-3xl shadow-2xl">
            <img 
              src={images.project5}
              alt="Project 5"
              loading="lazy"
              className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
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

export default ProjectPortfolio;
