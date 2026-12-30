'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Maximize2 } from 'lucide-react';

interface InteractiveImageViewerProps {
  src: string;
  alt: string;
  className?: string;
  /** Intrinsic width of the source image, used to reserve layout space. */
  width?: number;
  /** Intrinsic height of the source image, used to reserve layout space. */
  height?: number;
  /** Load the image eagerly and hint it as the LCP candidate. */
  priority?: boolean;
}

const InteractiveImageViewer: React.FC<InteractiveImageViewerProps> = ({
  src,
  alt,
  className = '',
  width,
  height,
  priority = false
}) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [lastTouchDistance, setLastTouchDistance] = useState(0);
  const [initialPinchScale, setInitialPinchScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const minScale = 0.5;
  const maxScale = 5;
  const zoomStep = 0.2;

  // Handle wheel zoom
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -zoomStep : zoomStep;
    const newScale = Math.min(Math.max(scale + delta, minScale), maxScale);
    setScale(newScale);
  }, [scale]);

  // Handle mouse drag start
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (scale > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
    }
  }, [scale, position]);

  // Handle mouse drag
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging && scale > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  }, [isDragging, dragStart, scale]);

  // Handle mouse drag end
  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Calculate distance between two touches
  const getTouchDistance = useCallback((touches: React.TouchList) => {
    if (touches.length < 2) return 0;
    const touch1 = touches[0];
    const touch2 = touches[1];
    return Math.sqrt(
      Math.pow(touch2.clientX - touch1.clientX, 2) +
      Math.pow(touch2.clientY - touch1.clientY, 2)
    );
  }, []);

  // Handle touch events for mobile
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    
    if (e.touches.length === 1) {
      // Single touch - start dragging if zoomed in
      if (scale > 1) {
        const touch = e.touches[0];
        setIsDragging(true);
        setDragStart({
          x: touch.clientX - position.x,
          y: touch.clientY - position.y
        });
      }
    } else if (e.touches.length === 2) {
      // Two touches - start pinch zoom
      setIsDragging(false);
      const distance = getTouchDistance(e.touches);
      setLastTouchDistance(distance);
      setInitialPinchScale(scale);
    }
  }, [scale, position, getTouchDistance]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    
    if (e.touches.length === 1 && isDragging && scale > 1) {
      // Single touch drag
      const touch = e.touches[0];
      setPosition({
        x: touch.clientX - dragStart.x,
        y: touch.clientY - dragStart.y
      });
    } else if (e.touches.length === 2) {
      // Pinch zoom
      const distance = getTouchDistance(e.touches);
      if (lastTouchDistance > 0) {
        const scaleChange = distance / lastTouchDistance;
        const newScale = Math.min(
          Math.max(initialPinchScale * scaleChange, minScale),
          maxScale
        );
        setScale(newScale);
      }
    }
  }, [isDragging, dragStart, scale, lastTouchDistance, initialPinchScale, getTouchDistance]);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 0) {
      setIsDragging(false);
      setLastTouchDistance(0);
    } else if (e.touches.length === 1) {
      // Switched from pinch to single touch
      setLastTouchDistance(0);
      if (scale > 1) {
        const touch = e.touches[0];
        setIsDragging(true);
        setDragStart({
          x: touch.clientX - position.x,
          y: touch.clientY - position.y
        });
      }
    }
  }, [scale, position]);

  // Zoom functions
  const zoomIn = useCallback(() => {
    setScale(prev => Math.min(prev + zoomStep, maxScale));
  }, []);

  const zoomOut = useCallback(() => {
    setScale(prev => Math.max(prev - zoomStep, minScale));
  }, []);

  const resetZoom = useCallback(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }, []);

  const toggleFullscreen = useCallback(() => {
    setIsFullscreen(prev => !prev);
    if (!isFullscreen) {
      resetZoom();
    }
  }, [isFullscreen, resetZoom]);

  // Reset position when scale changes
  useEffect(() => {
    if (scale === 1) {
      setPosition({ x: 0, y: 0 });
    }
  }, [scale]);

  // Handle escape key for fullscreen
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
        resetZoom();
      }
    };

    if (isFullscreen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isFullscreen, resetZoom]);

  const containerClasses = isFullscreen
    ? 'fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center'
    : `relative ${className}`;

  const imageClasses = isFullscreen
    ? 'max-w-[90vw] max-h-[90vh] object-contain'
    : 'w-full h-full object-contain rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300';

  return (
    <>
      <div
        ref={containerRef}
        className={containerClasses}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in',
          overflow: 'hidden',
          touchAction: 'none'
        }}
      >
        <img
          ref={imageRef}
          src={src}
          alt={alt}
          className={imageClasses}
          width={width}
          height={height}
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          style={{
            transform: `scale(${scale}) translate(${position.x / scale}px, ${position.y / scale}px)`,
            transformOrigin: 'center',
            transition: isDragging ? 'none' : 'transform 0.2s ease-out',
            userSelect: 'none',
            pointerEvents: 'none',
            // Reserve the correct box before the image bytes arrive so the
            // surrounding content never reflows when the image loads.
            aspectRatio: width && height ? `${width} / ${height}` : undefined
          }}
          draggable={false}
        />

        {/* Control buttons */}
        <div className={`absolute ${isFullscreen ? 'top-4 right-4' : 'top-2 right-2'} flex flex-col gap-2 z-10`}>
          <button
            onClick={zoomIn}
            disabled={scale >= maxScale}
            className="bg-white bg-opacity-90 hover:bg-opacity-100 p-2 rounded-full shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Zoom In"
          >
            <ZoomIn size={isFullscreen ? 24 : 20} className="text-gray-700" />
          </button>
          
          <button
            onClick={zoomOut}
            disabled={scale <= minScale}
            className="bg-white bg-opacity-90 hover:bg-opacity-100 p-2 rounded-full shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Zoom Out"
          >
            <ZoomOut size={isFullscreen ? 24 : 20} className="text-gray-700" />
          </button>
          
          <button
            onClick={resetZoom}
            disabled={scale === 1 && position.x === 0 && position.y === 0}
            className="bg-white bg-opacity-90 hover:bg-opacity-100 p-2 rounded-full shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Reset Zoom"
          >
            <RotateCcw size={isFullscreen ? 24 : 20} className="text-gray-700" />
          </button>
          
          <button
            onClick={toggleFullscreen}
            className="bg-white bg-opacity-90 hover:bg-opacity-100 p-2 rounded-full shadow-lg transition-all duration-200"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          >
            <Maximize2 size={isFullscreen ? 24 : 20} className="text-gray-700" />
          </button>
        </div>

        {/* Zoom indicator */}
        {scale !== 1 && (
          <div className={`absolute ${isFullscreen ? 'bottom-4 left-4' : 'bottom-2 left-2'} bg-black bg-opacity-70 text-white px-3 py-1 rounded-full text-sm font-medium`}>
            {Math.round(scale * 100)}%
          </div>
        )}

        {/* Instructions */}
        {isFullscreen && (
          <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white px-4 py-2 rounded-lg text-sm">
            <div>Mouse wheel, pinch, or buttons to zoom</div>
            <div>Drag to pan • ESC to exit</div>
          </div>
        )}
      </div>
    </>
  );
};

export default InteractiveImageViewer;