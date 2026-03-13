import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GalleryProps } from './types';
import { useTouchGestures } from './hooks/useTouchGestures';
import { useZoom } from './hooks/useZoom';
import './Gallery.css';

const Gallery: React.FC<GalleryProps> = ({
  images,
  isOpen,
  onClose,
  initialIndex = 0,
  showThumbnails = true,
  enableZoom = true,
  enableSwipe = true,
  className = '',
  infiniteScroll = true,
  centerNavigation = true,
  customClasses = {},
  customIds = {},
  customStyles = {},
  customCloseButton,
  customPrevButton,
  customNextButton,
  customCounter,
  customThumbnail,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [prevInitialIndex, setPrevInitialIndex] = useState(initialIndex);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  const [isImageLoading, setIsImageLoading] = useState(true);

  if (initialIndex !== prevInitialIndex || (isOpen && !prevIsOpen)) {
    setCurrentIndex(initialIndex);
    setPrevInitialIndex(initialIndex);
    setPrevIsOpen(isOpen);
    setIsImageLoading(true);
  }

  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const modalRef = useRef<HTMLDivElement>(null);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const { zoomState, containerRef, handleZoomReset, handleWheel } = useZoom();

  const navigateImage = useCallback((direction: number) => {
    setCurrentIndex((prevIndex) => {
      let newIndex = prevIndex + direction;
      
      if (infiniteScroll) {
        if (newIndex < 0) return images?.length - 1;
        if (newIndex >= images?.length) return 0;
      } else {
        if (newIndex < 0 || newIndex >= images?.length) return prevIndex;
      }
      return newIndex;
    });
    handleZoomReset();
    setIsImageLoading(true);
  }, [images?.length, handleZoomReset, infiniteScroll]);

  const { handleTouchStart, handleTouchMove, handleTouchEnd } = useTouchGestures(
    enableSwipe ? () => navigateImage(1) : undefined,
    enableSwipe ? () => navigateImage(-1) : undefined,
    undefined,
    onClose
  );

  useEffect(() => {
    if (showThumbnails && thumbnailsRef.current && isOpen) {
      const activeThumbnail = thumbnailsRef.current.children[currentIndex] as HTMLElement;
      if (activeThumbnail) {
        activeThumbnail.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    }
  }, [currentIndex, showThumbnails, isOpen]);

  useEffect(() => {
    const preloadIndices = [currentIndex - 1, currentIndex, currentIndex + 1].filter(
      (i) => i >= 0 && i < images?.length
    );

    preloadIndices.forEach((index) => {
      if (!loadedImages.has(index)) {
        const img = new Image();
        img.src = images?.[index]?.src || '';
        img.onload = () => {
          setLoadedImages((prev) => new Set(prev).add(index));
        };
      }
    });
  }, [currentIndex, images, loadedImages]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'Escape': onClose(); break;
        case 'ArrowLeft': navigateImage(-1); break;
        case 'ArrowRight': navigateImage(1); break;
      }
    };

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !modalRef.current) return;
      
      const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      
      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keydown', handleTab);
    document.body.style.overflow = 'hidden';

    modalRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keydown', handleTab);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, navigateImage]);

  const handleThumbnailClick = useCallback((index: number) => {
    setCurrentIndex(index);
    setIsImageLoading(true);
    handleZoomReset();
  }, [handleZoomReset]);

  const getClassNames = (element: keyof typeof customClasses, defaultClass: string) => {
    return `${defaultClass} ${customClasses[element] || ''}`.trim();
  };

  const getId = (element: keyof typeof customIds) => customIds[element];

  if (!isOpen || !images || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <div
      ref={modalRef}
      tabIndex={-1}
      id={getId('modal')}
      className={getClassNames('modal', `gallery-modal ${className}`)}
      style={customStyles.modal}
      role="dialog"
      aria-modal="true"
    >
      <div
        id={getId('backdrop')}
        className={getClassNames('backdrop', 'gallery-backdrop')}
        style={customStyles.backdrop}
        onClick={onClose}
      />

      <div
        id={getId('content')}
        className={getClassNames('content', 'gallery-content')}
        style={customStyles.content}
      >
        {customCloseButton || (
          <button
            id={getId('close')}
            className={getClassNames('close', 'gallery-close')}
            style={customStyles.close}
            onClick={onClose}
            aria-label="Close gallery"
          >
            &times;
          </button>
        )}

        {customPrevButton || (
          <button
            id={getId('navPrev')}
            className={`${getClassNames('navPrev', 'gallery-nav gallery-nav-prev')} ${
              centerNavigation ? 'centered' : 'edge'
            }`}
            style={{ ...customStyles.nav, ...customStyles.navPrev }}
            onClick={(e) => { e.stopPropagation(); navigateImage(-1); }}
            disabled={!infiniteScroll && currentIndex === 0}
            aria-label="Previous image"
          >
            &#8249;
          </button>
        )}

        {customNextButton || (
          <button
            id={getId('navNext')}
            className={`${getClassNames('navNext', 'gallery-nav gallery-nav-next')} ${
              centerNavigation ? 'centered' : 'edge'
            }`}
            style={{ ...customStyles.nav, ...customStyles.navNext }}
            onClick={(e) => { e.stopPropagation(); navigateImage(1); }}
            disabled={!infiniteScroll && currentIndex === images.length - 1}
            aria-label="Next image"
          >
            &#8250;
          </button>
        )}

        <div
          className={getClassNames('imageContainer', 'gallery-image-container')}
          style={customStyles.imageContainer}
          ref={containerRef}
          onWheel={enableZoom ? handleWheel : undefined}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {isImageLoading && (
            <div className="gallery-spinner" aria-label="Loading image"></div>
          )}
          <img
            id={getId('image')}
            src={currentImage.src}
            alt={currentImage.alt || `Image ${currentIndex + 1}`}
            onLoad={() => setIsImageLoading(false)}
            className={getClassNames('image', 'gallery-image')}
            style={{
              transform: `scale(${zoomState.scale}) translate(${zoomState.x}px, ${zoomState.y}px)`,
              opacity: isImageLoading ? 0 : 1,
              ...customStyles.image,
            }}
            draggable={false} 
          />
        </div>

        <div className={getClassNames('counter', 'gallery-counter')} style={customStyles.counter}>
          {customCounter
            ? customCounter(currentIndex + 1, images.length)
            : `${currentIndex + 1} / ${images.length}`}
        </div>

        {showThumbnails && (
          <div
            ref={thumbnailsRef}
            id={getId('thumbnails')}
            className={getClassNames('thumbnails', 'gallery-thumbnails')}
            style={customStyles.thumbnails}
          >
            {images.map((image, index) =>
              customThumbnail ? (
                <div key={index} onClick={() => handleThumbnailClick(index)}>
                  {customThumbnail(image, index, index === currentIndex)}
                </div>
              ) : (
                <button
                  key={index}
                  className={`${getClassNames('thumbnail', 'gallery-thumbnail')} ${
                    index === currentIndex ? getClassNames('thumbnailActive', 'active') : ''
                  }`.trim()}
                  style={{
                    ...customStyles.thumbnail,
                    ...(index === currentIndex ? customStyles.thumbnailActive : {}),
                  }}
                  onClick={() => handleThumbnailClick(index)}
                  aria-label={`Go to image ${index + 1}`}
                >
                  <img
                    src={image.thumbnail || image.src}
                    alt={image.alt || `Thumbnail ${index + 1}`}
                    loading="lazy"
                  />
                </button>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;