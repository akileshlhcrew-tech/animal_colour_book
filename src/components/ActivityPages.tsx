import React, { useRef, useState, useEffect } from 'react';
import { RotateCcw, PenTool } from 'lucide-react';

interface FavouriteAnimalPageProps {
  isPrintMode?: boolean;
}

export const FavouriteAnimalPage: React.FC<FavouriteAnimalPageProps> = ({ isPrintMode = false }) => {
  const [favAnimal, setFavAnimal] = useState('');
  const [whyLikeIt1, setWhyLikeIt1] = useState('');
  const [whyLikeIt2, setWhyLikeIt2] = useState('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#000000';
  }, []);

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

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
    if (isPrintMode) return;
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || isPrintMode) return;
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

  return (
    <div
      id="page-favourite-animal"
      className="w-full h-full flex flex-col justify-between p-8 sm:p-12 bg-white text-neutral-900 border-[6px] border-black rounded-xl select-none"
    >
      {/* Heading */}
      <div className="text-center pt-2">
        <h2
          id="favourite-animal-title"
          className="text-2xl sm:text-4xl font-black tracking-tight text-black uppercase"
        >
          MY FAVOURITE ANIMAL
        </h2>
        <div className="w-24 h-1.5 bg-black mx-auto mt-2 rounded-full"></div>
      </div>

      {/* Prompts */}
      <div className="space-y-4 my-2 px-2">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2">
          <span className="text-lg sm:text-xl font-black text-black shrink-0">
            My favourite animal is:
          </span>
          <input
            type="text"
            value={favAnimal}
            onChange={(e) => setFavAnimal(e.target.value)}
            placeholder="e.g. Lion, Panda, Dolphin..."
            className="flex-1 font-bold text-lg sm:text-xl border-b-2 border-black bg-transparent py-1 px-2 focus:outline-none focus:border-rose-500 placeholder:text-neutral-300 print:placeholder-transparent"
          />
        </div>

        <div className="space-y-2">
          <span className="text-lg sm:text-xl font-black text-black block">
            Why I like it:
          </span>
          <input
            type="text"
            value={whyLikeIt1}
            onChange={(e) => setWhyLikeIt1(e.target.value)}
            placeholder="Because it is cute and..."
            className="w-full font-bold text-lg sm:text-xl border-b-2 border-black bg-transparent py-1 px-2 focus:outline-none focus:border-rose-500 placeholder:text-neutral-300 print:placeholder-transparent"
          />
          <input
            type="text"
            value={whyLikeIt2}
            onChange={(e) => setWhyLikeIt2(e.target.value)}
            placeholder="Write more here..."
            className="w-full font-bold text-lg sm:text-xl border-b-2 border-black bg-transparent py-1 px-2 focus:outline-none focus:border-rose-500 placeholder:text-neutral-300 print:placeholder-transparent"
          />
        </div>
      </div>

      {/* Drawing Area Box */}
      <div className="relative flex-1 min-h-[260px] sm:min-h-[320px] my-2 border-4 border-dashed border-black rounded-2xl bg-neutral-50/50 flex flex-col items-center justify-center overflow-hidden">
        <canvas
          ref={canvasRef}
          width={600}
          height={400}
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={stopDraw}
          onMouseLeave={stopDraw}
          onTouchStart={startDraw}
          onTouchMove={draw}
          onTouchEnd={stopDraw}
          className="w-full h-full cursor-crosshair touch-none"
        />

        <div className="absolute top-3 left-4 pointer-events-none text-xs sm:text-sm font-extrabold text-neutral-400 flex items-center gap-1.5 print:text-neutral-300">
          <PenTool className="w-4 h-4" />
          <span>Draw your favourite animal here</span>
        </div>

        {!isPrintMode && (
          <button
            onClick={handleClear}
            className="absolute bottom-3 right-4 px-3 py-1.5 bg-white border-2 border-black text-xs font-black rounded-lg shadow-sm hover:bg-neutral-100 flex items-center gap-1 print:hidden"
            title="Clear drawing canvas"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Clear
          </button>
        )}
      </div>

      <div className="text-center text-xs font-bold text-neutral-400 pt-1">
        PAGE 34
      </div>
    </div>
  );
};

interface DrawYourOwnPageProps {
  isPrintMode?: boolean;
}

export const DrawYourOwnPage: React.FC<DrawYourOwnPageProps> = ({ isPrintMode = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#000000';
  }, []);

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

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
    if (isPrintMode) return;
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || isPrintMode) return;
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

  return (
    <div
      id="page-draw-animal"
      className="w-full h-full flex flex-col justify-between p-8 sm:p-12 bg-white text-neutral-900 border-[6px] border-black rounded-xl select-none"
    >
      {/* Heading */}
      <div className="text-center pt-2">
        <h2
          id="draw-animal-title"
          className="text-2xl sm:text-4xl font-black tracking-tight text-black uppercase"
        >
          DRAW YOUR OWN ANIMAL!
        </h2>
        <div className="w-24 h-1.5 bg-black mx-auto mt-2 rounded-full"></div>
      </div>

      {/* Small Instruction */}
      <div className="text-center my-3">
        <p
          id="draw-animal-instruction"
          className="text-lg sm:text-2xl font-black text-black"
        >
          Can you draw your favourite animal?
        </p>
      </div>

      {/* Large Empty Drawing Area with Simple Border (No completed animal) */}
      <div className="relative flex-1 min-h-[360px] sm:min-h-[460px] my-2 border-4 border-black rounded-2xl bg-white flex flex-col items-center justify-center overflow-hidden">
        <canvas
          ref={canvasRef}
          width={600}
          height={500}
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={stopDraw}
          onMouseLeave={stopDraw}
          onTouchStart={startDraw}
          onTouchMove={draw}
          onTouchEnd={stopDraw}
          className="w-full h-full cursor-crosshair touch-none"
        />

        <div className="absolute top-4 left-4 pointer-events-none text-xs sm:text-sm font-extrabold text-neutral-300 flex items-center gap-1.5">
          <PenTool className="w-4 h-4" />
          <span>Big Drawing Space</span>
        </div>

        {!isPrintMode && (
          <button
            onClick={handleClear}
            className="absolute bottom-4 right-4 px-3.5 py-1.5 bg-white border-2 border-black text-xs font-black rounded-lg shadow-sm hover:bg-neutral-100 flex items-center gap-1 print:hidden"
            title="Clear canvas"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Clear Canvas
          </button>
        )}
      </div>

      <div className="text-center text-xs font-bold text-neutral-400 pt-1">
        PAGE 35
      </div>
    </div>
  );
};
