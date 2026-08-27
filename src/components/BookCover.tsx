import React from 'react';
import { Sparkles, Heart, Star, Palette } from 'lucide-react';

interface BookCoverProps {
  onOpenBook?: () => void;
}

export const BookCover: React.FC<BookCoverProps> = ({ onOpenBook }) => {
  return (
    <div
      id="page-cover"
      className="relative w-full h-full flex flex-col justify-between p-8 sm:p-12 text-center select-none overflow-hidden bg-gradient-to-b from-amber-50 via-sky-50 to-emerald-50 border-8 border-amber-300 rounded-2xl shadow-xl print:shadow-none print:border-8 print:border-amber-400"
      style={{ boxSizing: 'border-box' }}
    >
      {/* Playful Floating Background Shapes */}
      <div className="absolute top-4 left-6 text-amber-400 opacity-60">
        <Sparkles className="w-8 h-8" />
      </div>
      <div className="absolute top-6 right-8 text-rose-400 opacity-60">
        <Heart className="w-7 h-7 fill-rose-400" />
      </div>
      <div className="absolute bottom-16 left-6 text-sky-400 opacity-60">
        <Star className="w-8 h-8 fill-sky-400" />
      </div>
      <div className="absolute bottom-20 right-8 text-emerald-400 opacity-60">
        <Palette className="w-8 h-8" />
      </div>

      {/* Top Banner: Age Group Badge */}
      <div className="flex justify-center items-center gap-2 pt-2">
        <span
          id="cover-age-badge"
          className="inline-block px-5 py-1.5 bg-rose-500 text-white font-extrabold text-sm sm:text-base tracking-widest rounded-full uppercase shadow-md"
        >
          Ages 3–6
        </span>
      </div>

      {/* Main Title & Subtitle Header */}
      <div className="my-2">
        <h1
          id="cover-main-title"
          className="text-3xl sm:text-5xl lg:text-6xl font-black text-indigo-950 tracking-tight leading-none drop-shadow-sm font-sans"
          style={{ letterSpacing: '-0.02em' }}
        >
          MY FIRST
          <span className="block text-4xl sm:text-6xl lg:text-7xl font-black text-rose-500 my-1">
            ANIMAL
          </span>
          <span className="block text-3xl sm:text-5xl lg:text-6xl font-black text-amber-500">
            COLOURING BOOK
          </span>
        </h1>

        <div className="mt-3">
          <p
            id="cover-subtitle"
            className="inline-block bg-white/90 px-4 py-1.5 rounded-full text-base sm:text-xl font-bold text-sky-700 shadow-sm border border-sky-200"
          >
            30 Cute Animals to Colour
          </p>
        </div>
      </div>

      {/* Hero Illustration: Cute Group of Original Animal Characters */}
      <div className="relative my-auto flex items-center justify-center py-2">
        <svg
          id="cover-animals-svg"
          viewBox="0 0 540 320"
          className="w-full max-h-[290px] drop-shadow-md"
          style={{ shapeRendering: 'geometricPrecision' }}
        >
          {/* Ground hill */}
          <ellipse cx="270" cy="310" rx="260" ry="40" fill="#a7f3d0" stroke="#059669" strokeWidth="4" />

          {/* Group: 1. Cute Lion (Left) */}
          <g id="cover-lion" transform="translate(60, 90)">
            {/* Mane */}
            <circle cx="70" cy="80" r="55" fill="#f59e0b" stroke="#000000" strokeWidth="4" />
            {/* Ears */}
            <circle cx="35" cy="45" r="14" fill="#fbbf24" stroke="#000000" strokeWidth="4" />
            <circle cx="105" cy="45" r="14" fill="#fbbf24" stroke="#000000" strokeWidth="4" />
            {/* Body */}
            <ellipse cx="70" cy="145" rx="36" ry="40" fill="#fbbf24" stroke="#000000" strokeWidth="4" />
            <ellipse cx="70" cy="148" rx="20" ry="24" fill="#fef3c7" stroke="#000000" strokeWidth="3" />
            {/* Head */}
            <circle cx="70" cy="85" r="38" fill="#fde68a" stroke="#000000" strokeWidth="4" />
            {/* Cheeks & Eyes */}
            <circle cx="50" cy="98" r="6" fill="#fca5a5" />
            <circle cx="90" cy="98" r="6" fill="#fca5a5" />
            <circle cx="55" cy="78" r="6" fill="#000000" />
            <circle cx="53" cy="76" r="2" fill="#ffffff" />
            <circle cx="85" cy="78" r="6" fill="#000000" />
            <circle cx="83" cy="76" r="2" fill="#ffffff" />
            {/* Nose & Smile */}
            <polygon points="65,88 75,88 70,94" fill="#b45309" stroke="#000000" strokeWidth="2" />
            <path d="M 64 96 Q 70 102 76 96" fill="none" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Group: 2. Cute Bunny (Center Left) */}
          <g id="cover-bunny" transform="translate(160, 110)">
            {/* Ears */}
            <ellipse cx="40" cy="15" rx="9" ry="26" fill="#ffffff" stroke="#000000" strokeWidth="3.5" />
            <ellipse cx="40" cy="15" rx="5" ry="18" fill="#fbcfe8" />
            <ellipse cx="65" cy="15" rx="9" ry="26" fill="#ffffff" stroke="#000000" strokeWidth="3.5" />
            <ellipse cx="65" cy="15" rx="5" ry="18" fill="#fbcfe8" />
            {/* Body */}
            <ellipse cx="52" cy="120" rx="30" ry="34" fill="#ffffff" stroke="#000000" strokeWidth="4" />
            {/* Head */}
            <circle cx="52" cy="65" r="30" fill="#ffffff" stroke="#000000" strokeWidth="4" />
            {/* Cheeks & Eyes */}
            <circle cx="38" cy="74" r="5" fill="#fca5a5" />
            <circle cx="66" cy="74" r="5" fill="#fca5a5" />
            <circle cx="42" cy="60" r="5" fill="#000000" />
            <circle cx="41" cy="58" r="1.5" fill="#ffffff" />
            <circle cx="62" cy="60" r="5" fill="#000000" />
            <circle cx="61" cy="58" r="1.5" fill="#ffffff" />
            {/* Nose & Smile */}
            <circle cx="52" cy="68" r="3" fill="#f43f5e" />
            <path d="M 47 73 Q 52 78 57 73" fill="none" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Group: 3. Cute Elephant (Center Right) */}
          <g id="cover-elephant" transform="translate(245, 80)">
            {/* Big Ears */}
            <ellipse cx="30" cy="75" rx="28" ry="36" fill="#93c5fd" stroke="#000000" strokeWidth="4" />
            <ellipse cx="30" cy="75" rx="16" ry="22" fill="#bfdbfe" />
            <ellipse cx="120" cy="75" rx="28" ry="36" fill="#93c5fd" stroke="#000000" strokeWidth="4" />
            <ellipse cx="120" cy="75" rx="16" ry="22" fill="#bfdbfe" />
            {/* Body */}
            <ellipse cx="75" cy="155" rx="46" ry="42" fill="#60a5fa" stroke="#000000" strokeWidth="4" />
            {/* Head */}
            <circle cx="75" cy="85" r="42" fill="#93c5fd" stroke="#000000" strokeWidth="4" />
            {/* Eyes */}
            <circle cx="58" cy="75" r="6" fill="#000000" />
            <circle cx="56" cy="73" r="2" fill="#ffffff" />
            <circle cx="92" cy="75" r="6" fill="#000000" />
            <circle cx="90" cy="73" r="2" fill="#ffffff" />
            {/* Curly Trunk */}
            <path d="M 68 95 Q 65 140 85 140 Q 105 135 95 115" fill="none" stroke="#000000" strokeWidth="7" strokeLinecap="round" />
          </g>

          {/* Group: 4. Cute Panda (Right) */}
          <g id="cover-panda" transform="translate(370, 95)">
            {/* Black Ears */}
            <circle cx="35" cy="35" r="16" fill="#1e293b" stroke="#000000" strokeWidth="4" />
            <circle cx="95" cy="35" r="16" fill="#1e293b" stroke="#000000" strokeWidth="4" />
            {/* Body */}
            <ellipse cx="65" cy="140" rx="38" ry="42" fill="#ffffff" stroke="#000000" strokeWidth="4" />
            <ellipse cx="65" cy="145" rx="22" ry="24" fill="#f8fafc" />
            {/* Head */}
            <circle cx="65" cy="75" r="38" fill="#ffffff" stroke="#000000" strokeWidth="4" />
            {/* Eye Patches */}
            <ellipse cx="48" cy="72" rx="10" ry="8" fill="#1e293b" />
            <ellipse cx="82" cy="72" rx="10" ry="8" fill="#1e293b" />
            <circle cx="48" cy="72" r="3" fill="#ffffff" />
            <circle cx="82" cy="72" r="3" fill="#ffffff" />
            {/* Snout & Nose */}
            <ellipse cx="65" cy="85" rx="12" ry="8" fill="#f1f5f9" stroke="#000000" strokeWidth="2" />
            <ellipse cx="65" cy="82" rx="5" ry="3.5" fill="#000000" />
            <path d="M 61 88 Q 65 92 69 88" fill="none" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Decorative Crayon Box / Pencils at bottom */}
          <g id="cover-crayons" transform="translate(180, 270)">
            <rect x="0" y="0" width="180" height="40" rx="6" fill="#fbbf24" stroke="#d97706" strokeWidth="3" />
            <text x="90" y="26" textAnchor="middle" fill="#78350f" fontWeight="bold" fontSize="16">CRAYONS</text>
            {/* Crayon tips peeking */}
            <polygon points="20,0 28,-18 36,0" fill="#ef4444" stroke="#000000" strokeWidth="2" />
            <polygon points="50,0 58,-18 66,0" fill="#3b82f6" stroke="#000000" strokeWidth="2" />
            <polygon points="80,0 88,-18 96,0" fill="#10b981" stroke="#000000" strokeWidth="2" />
            <polygon points="110,0 118,-18 126,0" fill="#ec4899" stroke="#000000" strokeWidth="2" />
            <polygon points="140,0 148,-18 156,0" fill="#8b5cf6" stroke="#000000" strokeWidth="2" />
          </g>
        </svg>
      </div>

      {/* Bottom Highlights & Features */}
      <div className="mt-2 pt-2 border-t-2 border-amber-200/80 flex justify-around items-center text-xs sm:text-sm font-extrabold text-amber-900">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
          Thick Outlines
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
          Large Coloring Areas
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block"></span>
          A4 Print Ready
        </span>
      </div>

      {onOpenBook && (
        <div className="mt-4 print:hidden">
          <button
            onClick={onOpenBook}
            className="px-8 py-3 bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white font-black text-lg rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Start Colouring ➔
          </button>
        </div>
      )}
    </div>
  );
};
