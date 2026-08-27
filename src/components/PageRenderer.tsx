import React, { useRef, useEffect, useState } from 'react';
import { BookPage, AnimalDefinition, ToolMode } from '../types';
import { AnimalSvg } from './AnimalSvg';
import { BookCover } from './BookCover';
import { BelongsToPage } from './BelongsToPage';
import { InstructionPage } from './InstructionPage';
import { FavouriteAnimalPage, DrawYourOwnPage } from './ActivityPages';
import { BackCover } from './BackCover';
import { getAnimalByPage } from '../data/animals';

interface PageRendererProps {
  page: BookPage;
  fills?: Record<string, string>;
  onPartClick?: (partId: string) => void;
  currentTool?: ToolMode;
  currentColor?: string;
  brushSize?: number;
  isPrintMode?: boolean;
  onOpenBook?: () => void;
  childName?: string;
  childAge?: string;
  onUpdateChildInfo?: (name: string, age: string) => void;
}

export const PageRenderer: React.FC<PageRendererProps> = ({
  page,
  fills = {},
  onPartClick,
  currentTool = 'fill',
  currentColor = '#ef4444',
  brushSize = 14,
  isPrintMode = false,
  onOpenBook,
  childName = '',
  childAge = '',
  onUpdateChildInfo,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // Clear or setup canvas when page changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, [page.pageNumber]);

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if ('touches' in e) {
      const touch = e.touches[0];
      return {
        x: (touch.clientX - rect.left) * scaleX,
        y: (touch.clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
    if (currentTool === 'fill' || isPrintMode) return;
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.lineWidth = brushSize;
    if (currentTool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
    } else if (currentTool === 'crayon') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = currentColor;
      ctx.globalAlpha = 0.85;
    } else if (currentTool === 'pencil') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = currentColor;
      ctx.globalAlpha = 1.0;
      ctx.lineWidth = Math.min(brushSize, 6);
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = currentColor;
      ctx.globalAlpha = 0.9;
    }

    const { x, y } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || currentTool === 'fill' || isPrintMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoordinates(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDraw = () => {
    setIsDrawing(false);
  };

  // Render Special Non-Animal Pages
  if (page.type === 'front-cover') {
    return <BookCover onOpenBook={onOpenBook} />;
  }
  if (page.type === 'ownership') {
    return (
      <BelongsToPage
        initialName={childName}
        initialAge={childAge}
        onUpdate={onUpdateChildInfo}
      />
    );
  }
  if (page.type === 'instructions') {
    return <InstructionPage />;
  }
  if (page.type === 'favourite-animal') {
    return <FavouriteAnimalPage isPrintMode={isPrintMode} />;
  }
  if (page.type === 'draw-animal') {
    return <DrawYourOwnPage isPrintMode={isPrintMode} />;
  }
  if (page.type === 'back-cover') {
    return <BackCover />;
  }

  // Animal Colouring Page (Pages 4–33)
  const animal = getAnimalByPage(page.pageNumber);
  if (!animal) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-white text-black font-bold">
        Page {page.pageNumber}
      </div>
    );
  }

  return (
    <div
      id={`page-${page.pageNumber}-${animal.id}`}
      className="relative w-full h-full flex flex-col justify-between p-6 sm:p-10 bg-white text-neutral-900 border-[6px] border-black rounded-xl select-none overflow-hidden"
      style={{ boxSizing: 'border-box' }}
    >
      {/* Top Header Margin space */}
      <div className="flex justify-between items-center px-2 pt-1 opacity-70">
        <span className="text-xs font-black tracking-widest text-neutral-400 uppercase">
          MY FIRST ANIMAL COLOURING BOOK
        </span>
        <span className="text-xs font-black tracking-widest text-neutral-500">
          PAGE {page.pageNumber}
        </span>
      </div>

      {/* Main Illustration Area: Exactly 1 large centered animal occupying ~65–80% usable space */}
      <div className="relative flex-1 my-auto flex items-center justify-center w-full px-2 py-2 overflow-hidden">
        <AnimalSvg
          animal={animal}
          fills={fills}
          onPartClick={onPartClick}
          isPrintMode={isPrintMode}
          className="w-full h-full max-h-[500px] object-contain drop-shadow-none"
        />

        {/* Freehand Drawing Overlay Canvas for Crayon & Pencil tools */}
        {!isPrintMode && currentTool !== 'fill' && (
          <canvas
            ref={canvasRef}
            width={600}
            height={680}
            onMouseDown={startDraw}
            onMouseMove={draw}
            onMouseUp={stopDraw}
            onMouseLeave={stopDraw}
            onTouchStart={startDraw}
            onTouchMove={draw}
            onTouchEnd={stopDraw}
            className="absolute inset-0 w-full h-full cursor-crosshair z-20 touch-none pointer-events-auto"
          />
        )}
      </div>

      {/* Bottom Animal Name: Large, Bold, Clear, Centered */}
      <div className="text-center pt-2 pb-1 border-t-2 border-dashed border-black/20">
        <h2
          id={`animal-title-${animal.id}`}
          className="text-3xl sm:text-5xl lg:text-6xl font-black text-black tracking-wider uppercase font-sans leading-none"
          style={{ letterSpacing: '0.08em' }}
        >
          {animal.name}
        </h2>
        
        {/* Subtle fun fact for interactive play (hidden in clean print) */}
        {!isPrintMode && (
          <p className="mt-1 text-xs sm:text-sm font-semibold text-neutral-500 print:hidden italic max-w-md mx-auto">
            {animal.description}
          </p>
        )}
      </div>
    </div>
  );
};
