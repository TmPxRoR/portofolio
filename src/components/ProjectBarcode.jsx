import React from 'react';
import { content, images } from '../constants';

const ProjectBarcode = () => {
  return (
    <section className="min-h-screen flex items-center justify-center py-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="container mx-auto px-6">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="space-y-8">
            <p className="text-xl leading-relaxed" style={{ color: 'var(--color-foreground)' }}>
              {content.projectBarcode.description}
            </p>
            
            {/* Instruction Box */}
            <div className="p-6 rounded-3xl transition-colors duration-300" style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-background)' }}>
              <div className="flex items-center justify-center space-x-4">
                <div>
                  <h3 className="text-lg font-bold mb-2">
                    {content.projectBarcode.instruction}
                  </h3>
                  <p className="text-sm opacity-90">
                    Gunakan kamera smartphone Anda untuk scan QR Code
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - QR Code */}
          <div className="flex flex-col items-center space-y-6">
            <div className="relative group">
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: 'var(--color-primary)' }}></div>
              <img 
                src={images.barcode}
                alt="Project Documentation QR Code"
                loading="lazy"
                className="relative w-80 h-80 object-contain rounded-3xl shadow-2xl transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            
            <div className="text-center space-y-2">
              <p className="text-lg font-semibold" style={{ color: 'var(--color-foreground)' }}>
                Scan untuk Akses
              </p>
              <p className="text-sm" style={{ color: 'var(--color-foreground)', opacity: 0.8 }}>
                Klik atau scan QR Code di atas
              </p>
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

export default ProjectBarcode;
