import React from 'react';
import { content, images } from '../constants';

const Certificates = () => {
  return (
    <section className="min-h-screen flex items-center justify-center py-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="container mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-8xl font-bold" style={{ color: 'var(--color-foreground)' }}>
            {content.certificates.title}
          </h2>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-center">
          {/* Left Side - Column 4 (View All Button) - 1/4 width */}
          <div className="lg:col-span-1 flex flex-col justify-center items-center text-center space-y-6">
            <div className="text-6xl" style={{ color: 'var(--color-primary)' }}>
              🏆
            </div>
            <h3 className="text-2xl font-bold" style={{ color: 'var(--color-foreground)' }}>
              Lihat Semua
            </h3>
            <p className="text-sm" style={{ color: 'var(--color-foreground)', opacity: 0.8 }}>
              Jelajahi koleksi lengkap sertifikat saya
            </p>
            <a 
              href={content.certificates.viewAllUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 font-bold rounded-full transition-colors duration-300 hover:opacity-90"
              style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-background)' }}
            >
              View All Certificates
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Right Side - Columns 3,1,2 - 3/4 width */}
          <div className="lg:col-span-3 space-y-8">
            {/* Column 3 - Text Content (Top) */}
            <div className="space-y-6">
              <p className="text-lg leading-relaxed" style={{ color: 'var(--color-foreground)' }}>
                {content.certificates.description}
              </p>
            </div>

            {/* Columns 1 & 2 - Images (Bottom) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Column 1 - Certificate Image 1 */}
              <div className="group relative overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  src={images.cert1}
                  alt="Certificate 1"
                  loading="lazy"
                  className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Column 2 - Certificate Image 2 */}
              <div className="group relative overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  src={images.cert2}
                  alt="Certificate 2"
                  loading="lazy"
                  className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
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

export default Certificates;
