import React, { useState } from 'react';
import Gallery from './Gallery';
import { GalleryImage } from './types';
import './App.css';

const sampleImages: GalleryImage[] = [
  {
    src: 'https://picsum.photos/1200/800?random=1',
    alt: 'Image 1',
    thumbnail: 'https://picsum.photos/150/100?random=1'
  },
  {
    src: 'https://picsum.photos/800/1200?random=2',
    alt: 'Image 2',
    thumbnail: 'https://picsum.photos/150/100?random=2'
  },
  {
    src: 'https://picsum.photos/1200/900?random=3',
    alt: 'Image 3',
    thumbnail: 'https://picsum.photos/150/100?random=3'
  },
  {
    src: 'https://picsum.photos/1000/1200?random=4',
    alt: 'Image 4',
    thumbnail: 'https://picsum.photos/150/100?random=4'
  },
  {
    src: 'https://picsum.photos/1100/800?random=5',
    alt: 'Image 5',
    thumbnail: 'https://picsum.photos/150/100?random=5'
  }
];

function App() {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openGallery = (index: number) => {
    setCurrentImageIndex(index);
    setIsGalleryOpen(true);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>React Gallery Demo</h1>
      </header>
      
      <div className="gallery-grid">
        {sampleImages.map((image, index) => (
          <div
            key={index}
            className="grid-item"
            onClick={() => openGallery(index)}
          >
            <img
              src={image.thumbnail || image.src}
              alt={image.alt}
              loading="lazy"
            />
          </div>
        ))}
      </div>

      <Gallery
        images={sampleImages}
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        initialIndex={currentImageIndex}
        showThumbnails={true}
        enableZoom={true}
        enableSwipe={true}
      />
    </div>
  );
}

export default App;
