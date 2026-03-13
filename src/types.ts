export interface GalleryImage {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  thumbnail?: string;
}

export interface GalleryCustomClasses {
  modal?: string;
  backdrop?: string;
  content?: string;
  close?: string;
  nav?: string;
  navPrev?: string;
  navNext?: string;
  imageContainer?: string;
  image?: string;
  counter?: string;
  thumbnails?: string;
  thumbnail?: string;
  thumbnailActive?: string;
}

export interface GalleryCustomIds {
  modal?: string;
  backdrop?: string;
  content?: string;
  close?: string;
  navPrev?: string;
  navNext?: string;
  image?: string;
  counter?: string;
  thumbnails?: string;
}

export interface GalleryCustomStyles {
  modal?: React.CSSProperties;
  backdrop?: React.CSSProperties;
  content?: React.CSSProperties;
  close?: React.CSSProperties;
  nav?: React.CSSProperties;
  navPrev?: React.CSSProperties;
  navNext?: React.CSSProperties;
  imageContainer?: React.CSSProperties;
  image?: React.CSSProperties;
  counter?: React.CSSProperties;
  thumbnails?: React.CSSProperties;
  thumbnail?: React.CSSProperties;
  thumbnailActive?: React.CSSProperties;
}

export interface GalleryProps {
  images: GalleryImage[];
  isOpen: boolean;
  onClose: () => void;
  initialIndex?: number;
  showThumbnails?: boolean;
  enableZoom?: boolean;
  enableSwipe?: boolean;
  className?: string;
  
  // Navigation options
  infiniteScroll?: boolean;
  centerNavigation?: boolean;
  
  // Customization options
  customClasses?: GalleryCustomClasses;
  customIds?: GalleryCustomIds;
  customStyles?: GalleryCustomStyles;
  
  // Custom components
  customCloseButton?: React.ReactNode;
  customPrevButton?: React.ReactNode;
  customNextButton?: React.ReactNode;
  customCounter?: (current: number, total: number) => React.ReactNode;
  customThumbnail?: (image: GalleryImage, index: number, isActive: boolean) => React.ReactNode;
}

export interface TouchState {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

export interface ZoomState {
  scale: number;
  x: number;
  y: number;
}
