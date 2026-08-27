import React from 'react';
import {
  PaintBucket,
  Pen,
  Pencil,
  Eraser,
  RotateCcw,
  Printer,
  Sparkles,
  Download,
  Share2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ToolMode } from '../types';

export const CRAYON_PALETTE = [
  { name: 'Cherry Red', hex: '#ef4444' },
  { name: 'Sunset Orange', hex: '#f97316' },
  { name: 'Warm Amber', hex: '#f59e0b' },
  { name: 'Sunshine Yellow', hex: '#eab308' },
  { name: 'Lime Green', hex: '#84cc16' },
  { name: 'Jungle Green', hex: '#10b981' },
  { name: 'Teal Blue', hex: '#14b8a6' },
  { name: 'Sky Blue', hex: '#0ea5e9' },
  { name: 'Royal Blue', hex: '#3b82f6' },
  { name: 'Indigo', hex: '#6366f1' },
  { name: 'Purple', hex: '#a855f7' },
  { name: 'Bubblegum Pink', hex: '#ec4899' },
  { name: 'Rose', hex: '#f43f5e' },
  { name: 'Chocolate Brown', hex: '#78350f' },
  { name: 'Warm Tan', hex: '#d97706' },
  { name: 'Pure White', hex: '#ffffff' },
  { name: 'Charcoal Grey', hex: '#64748b' },
  { name: 'Midnight Black', hex: '#0f172a' },
];

interface ColoringToolbarProps {
  currentTool: ToolMode;
  currentColor: string;
  brushSize: number;
  onToolChange: (tool: ToolMode) => void;
  onColorChange: (color: string) => void;
  onBrushSizeChange: (size: number) => void;
  onClearPage: () => void;
  onPrintPage: () => void;
  onExportImage?: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const ColoringToolbar: React.FC<ColoringToolbarProps> = ({
  currentTool,
  currentColor,
  brushSize,
  onToolChange,
  onColorChange,
  onBrushSizeChange,
  onClearPage,
  onPrintPage,
  onExportImage,
  soundEnabled,
  onToggleSound,
}) => {
  return (
    <div
      id="coloring-toolbar"
      className="bg-white border-2 border-neutral-200 shadow-md rounded-2xl p-3 sm:p-4 flex flex-col gap-3 select-none"
    >
      {/* Top Row: Tool selector & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
        {/* Tool Modes */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            id="tool-fill"
            onClick={() => onToolChange('fill')}
            className={`flex items-center gap-1 px-3 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              currentTool === 'fill'
                ? 'bg-rose-500 text-white shadow-md'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
            title="Paint Bucket: Tap any section to fill with colour"
          >
            <PaintBucket className="w-4 h-4" />
            <span>Fill Color</span>
          </button>

          <button
            id="tool-crayon"
            onClick={() => onToolChange('crayon')}
            className={`flex items-center gap-1 px-3 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              currentTool === 'crayon'
                ? 'bg-rose-500 text-white shadow-md'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
            title="Crayon brush"
          >
            <Pen className="w-4 h-4" />
            <span>Crayon</span>
          </button>

          <button
            id="tool-pencil"
            onClick={() => onToolChange('pencil')}
            className={`flex items-center gap-1 px-3 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              currentTool === 'pencil'
                ? 'bg-rose-500 text-white shadow-md'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
            title="Fine Pencil"
          >
            <Pencil className="w-4 h-4" />
            <span>Pencil</span>
          </button>

          <button
            id="tool-eraser"
            onClick={() => onToolChange('eraser')}
            className={`flex items-center gap-1 px-3 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              currentTool === 'eraser'
                ? 'bg-rose-500 text-white shadow-md'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
            title="Eraser"
          >
            <Eraser className="w-4 h-4" />
            <span>Eraser</span>
          </button>
        </div>

        {/* Brush Size Selector (for drawing tools) */}
        {currentTool !== 'fill' && (
          <div className="flex items-center gap-1 bg-neutral-100 p-1 rounded-xl">
            <span className="text-xs font-extrabold text-neutral-500 px-2">Size</span>
            {[6, 14, 24, 36].map((size) => (
              <button
                key={size}
                onClick={() => onBrushSizeChange(size)}
                className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                  brushSize === size
                    ? 'bg-white text-neutral-900 shadow-sm border border-neutral-300 font-bold'
                    : 'text-neutral-500 hover:text-neutral-800'
                }`}
              >
                <div
                  className="rounded-full bg-neutral-900"
                  style={{ width: Math.max(4, size / 3), height: Math.max(4, size / 3) }}
                />
              </button>
            ))}
          </div>
        )}

        {/* Utilities: Clear, Sound, Print */}
        <div className="flex items-center gap-1.5 ml-auto">
          <button
            onClick={onToggleSound}
            className={`p-2 rounded-xl border transition-all ${
              soundEnabled
                ? 'bg-amber-50 border-amber-200 text-amber-700'
                : 'bg-neutral-50 border-neutral-200 text-neutral-400'
            }`}
            title={soundEnabled ? 'Mute sound effects' : 'Enable playful sound effects'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={onClearPage}
            className="flex items-center gap-1 px-3 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold rounded-xl transition-all"
            title="Reset this page to pure black & white"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            onClick={onPrintPage}
            className="flex items-center gap-1 px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-black rounded-xl border border-indigo-200 transition-all"
            title="Print this page in A4 format"
          >
            <Printer className="w-4 h-4 text-indigo-600" />
            <span>Print Page</span>
          </button>

          {onExportImage && (
            <button
              onClick={onExportImage}
              className="flex items-center gap-1 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-black rounded-xl border border-emerald-200 transition-all"
              title="Save coloring artwork as PNG image"
            >
              <Download className="w-4 h-4 text-emerald-600" />
              <span>Save PNG</span>
            </button>
          )}
        </div>
      </div>

      {/* Bottom Row: Crayon Color Palette Box */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-extrabold text-neutral-500 uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Pick A Crayon Colour
          </span>
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full border text-neutral-700"
            style={{ backgroundColor: currentColor, color: currentColor === '#ffffff' || currentColor === '#eab308' ? '#000000' : '#ffffff' }}
          >
            {CRAYON_PALETTE.find((c) => c.hex.toLowerCase() === currentColor.toLowerCase())?.name || currentColor}
          </span>
        </div>

        <div className="grid grid-cols-9 sm:grid-cols-18 gap-1.5 sm:gap-2">
          {CRAYON_PALETTE.map((col) => {
            const isSelected = currentColor.toLowerCase() === col.hex.toLowerCase();
            return (
              <button
                key={col.hex}
                id={`crayon-color-${col.name.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => onColorChange(col.hex)}
                className={`group relative h-9 sm:h-11 rounded-xl transition-all transform flex items-center justify-center border ${
                  col.hex === '#ffffff' ? 'border-neutral-300' : 'border-black/10'
                } ${
                  isSelected
                    ? 'ring-4 ring-rose-400 scale-105 shadow-md z-10'
                    : 'hover:scale-105 hover:shadow'
                }`}
                style={{ backgroundColor: col.hex }}
                title={col.name}
              >
                {isSelected && (
                  <div
                    className="w-2.5 h-2.5 rounded-full border border-black/30"
                    style={{
                      backgroundColor: col.hex === '#ffffff' || col.hex === '#eab308' ? '#000000' : '#ffffff',
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
