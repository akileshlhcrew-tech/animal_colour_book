import React, { useState } from 'react';

interface BelongsToPageProps {
  initialName?: string;
  initialAge?: string;
  onUpdate?: (name: string, age: string) => void;
}

export const BelongsToPage: React.FC<BelongsToPageProps> = ({
  initialName = '',
  initialAge = '',
  onUpdate,
}) => {
  const [name, setName] = useState(initialName);
  const [age, setAge] = useState(initialAge);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    onUpdate?.(e.target.value, age);
  };

  const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAge(e.target.value);
    onUpdate?.(name, e.target.value);
  };

  return (
    <div
      id="page-belongs-to"
      className="w-full h-full flex flex-col justify-between p-8 sm:p-14 bg-white text-neutral-900 border-[6px] border-black rounded-xl select-none"
    >
      {/* Top Small Header */}
      <div className="text-center pt-4">
        <h2
          id="belongs-title"
          className="text-2xl sm:text-4xl font-black tracking-tight text-black uppercase"
          style={{ letterSpacing: '0.05em' }}
        >
          THIS BOOK BELONGS TO
        </h2>
        <div className="w-24 h-1.5 bg-black mx-auto mt-3 rounded-full"></div>
      </div>

      {/* Center Decorative Border Box with Form Fields */}
      <div className="my-auto max-w-md mx-auto w-full border-4 border-dashed border-black rounded-2xl p-6 sm:p-10 text-left bg-neutral-50/50">
        <div className="space-y-8">
          <div>
            <label
              htmlFor="child-name-input"
              className="block text-xl sm:text-2xl font-black text-black mb-2"
            >
              Name:
            </label>
            <div className="relative">
              <input
                id="child-name-input"
                type="text"
                value={name}
                onChange={handleNameChange}
                placeholder="Write your name here..."
                className="w-full text-xl sm:text-2xl font-bold border-b-4 border-black bg-transparent py-2 focus:outline-none focus:border-rose-500 placeholder:text-neutral-300 print:placeholder-transparent"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="child-age-input"
              className="block text-xl sm:text-2xl font-black text-black mb-2"
            >
              Age:
            </label>
            <div className="relative">
              <input
                id="child-age-input"
                type="text"
                value={age}
                onChange={handleAgeChange}
                placeholder="Write your age..."
                className="w-full text-xl sm:text-2xl font-bold border-b-4 border-black bg-transparent py-2 focus:outline-none focus:border-rose-500 placeholder:text-neutral-300 print:placeholder-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Small Original Animal Outlines at the bottom */}
      <div className="flex justify-around items-center pt-6 opacity-90">
        {/* Small Lion Outline */}
        <svg viewBox="0 0 100 100" className="w-16 h-16 sm:w-20 sm:h-20">
          <circle cx="50" cy="50" r="35" fill="none" stroke="#000000" strokeWidth="4" />
          <circle cx="35" cy="45" r="5" fill="#000000" />
          <circle cx="65" cy="45" r="5" fill="#000000" />
          <polygon points="46,55 54,55 50,60" fill="#000000" />
          <path d="M 45 64 Q 50 70 55 64" fill="none" stroke="#000000" strokeWidth="3" />
        </svg>

        {/* Small Bunny Outline */}
        <svg viewBox="0 0 100 100" className="w-16 h-16 sm:w-20 sm:h-20">
          <ellipse cx="38" cy="25" rx="8" ry="20" fill="none" stroke="#000000" strokeWidth="4" />
          <ellipse cx="62" cy="25" rx="8" ry="20" fill="none" stroke="#000000" strokeWidth="4" />
          <circle cx="50" cy="65" r="28" fill="none" stroke="#000000" strokeWidth="4" />
          <circle cx="40" cy="60" r="4" fill="#000000" />
          <circle cx="60" cy="60" r="4" fill="#000000" />
          <circle cx="50" cy="68" r="3" fill="#000000" />
          <path d="M 44 73 Q 50 78 56 73" fill="none" stroke="#000000" strokeWidth="3" />
        </svg>

        {/* Small Bear Outline */}
        <svg viewBox="0 0 100 100" className="w-16 h-16 sm:w-20 sm:h-20">
          <circle cx="28" cy="30" r="14" fill="none" stroke="#000000" strokeWidth="4" />
          <circle cx="72" cy="30" r="14" fill="none" stroke="#000000" strokeWidth="4" />
          <circle cx="50" cy="55" r="32" fill="none" stroke="#000000" strokeWidth="4" />
          <circle cx="40" cy="50" r="4" fill="#000000" />
          <circle cx="60" cy="50" r="4" fill="#000000" />
          <ellipse cx="50" cy="62" rx="14" ry="10" fill="none" stroke="#000000" strokeWidth="3" />
          <ellipse cx="50" cy="58" rx="6" ry="4" fill="#000000" />
          <path d="M 45 66 Q 50 71 55 66" fill="none" stroke="#000000" strokeWidth="3" />
        </svg>

        {/* Small Puppy Outline */}
        <svg viewBox="0 0 100 100" className="w-16 h-16 sm:w-20 sm:h-20">
          <path d="M 25 35 C 10 40 15 70 30 70 Z" fill="none" stroke="#000000" strokeWidth="4" />
          <path d="M 75 35 C 90 40 85 70 70 70 Z" fill="none" stroke="#000000" strokeWidth="4" />
          <circle cx="50" cy="55" r="30" fill="none" stroke="#000000" strokeWidth="4" />
          <circle cx="40" cy="50" r="4" fill="#000000" />
          <circle cx="60" cy="50" r="4" fill="#000000" />
          <ellipse cx="50" cy="60" rx="12" ry="8" fill="none" stroke="#000000" strokeWidth="3" />
          <ellipse cx="50" cy="56" rx="5" ry="3.5" fill="#000000" />
          <path d="M 45 64 Q 50 68 55 64" fill="none" stroke="#000000" strokeWidth="3" />
        </svg>
      </div>

      <div className="text-center text-xs font-bold text-neutral-400">
        PAGE 2
      </div>
    </div>
  );
};
