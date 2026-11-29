import React, { useState } from 'react';

export default function GallerySection() {
  const images = [
    {
      id: 1,
      src: '/gokart.webp', // The processed go-kart image
      alt: 'SAE Go-Kart Chassis',
      caption: 'SAE Go-Kart Prototype — Custom Chassis & Hydraulic Braking System'
    }
    // More images can be added here easily
  ];

  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <section id="gallery" className="relative bg-kh-black py-20 border-b border-kh-border">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        
        <div className="mb-12">
          <h2 className="font-sans font-bold text-3xl text-kh-white mb-4">Gallery</h2>
          <p className="font-sans text-[15px] text-gray-400 max-w-[600px]">
            A visual overview of the prototypes, manufacturing environments, and physical engineering projects I have worked on.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img) => (
            <div 
              key={img.id} 
              className="group relative aspect-video bg-[#111111] border border-kh-border cursor-pointer overflow-hidden flex items-center justify-center"
              onClick={() => setSelectedImg(img)}
            >
              {/* Image */}
              <img 
                src={img.src} 
                alt={img.alt} 
                className="max-h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="font-sans text-sm font-medium text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {img.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImg && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4 sm:p-8 backdrop-blur-sm">
          <button 
            className="absolute top-6 right-6 sm:top-10 sm:right-10 text-white/50 hover:text-white font-sans text-sm tracking-widest uppercase transition-colors"
            onClick={() => setSelectedImg(null)}
          >
            Close ✕
          </button>
          
          <img 
            src={selectedImg.src} 
            alt={selectedImg.alt} 
            className="max-w-full max-h-[80vh] object-contain mb-6"
          />
          
          <p className="font-sans text-white/80 text-center max-w-[600px]">
            {selectedImg.caption}
          </p>
        </div>
      )}
    </section>
  );
}
