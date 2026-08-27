import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Printer,
  FileDown,
  LayoutGrid,
  Sparkles,
  Info,
  Layers,
  Heart,
  CheckCircle2,
} from 'lucide-react';

import { ToolMode, BookPage } from './types';
import { BOOK_PAGES, TOTAL_PAGES } from './data/pages';
import { ANIMALS, getAnimalByPage } from './data/animals';
import { PageRenderer } from './components/PageRenderer';
import { ColoringToolbar } from './components/ColoringToolbar';
import { PrintAllView } from './components/PrintAllView';
import { exportBookToPdf } from './utils/pdfExport';
import { sounds } from './utils/soundEffects';

export function App() {
  const [currentPageNum, setCurrentPageNum] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'single' | 'grid' | 'spread'>('single');
  const [currentTool, setCurrentTool] = useState<ToolMode>('fill');
  const [currentColor, setCurrentColor] = useState<string>('#ef4444');
  const [brushSize, setBrushSize] = useState<number>(14);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [childName, setChildName] = useState<string>('');
  const [childAge, setChildAge] = useState<string>('');
  const [pageFills, setPageFills] = useState<Record<number, Record<string, string>>>({});
  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);
  const [pdfProgress, setPdfProgress] = useState<{ current: number; total: number } | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const currentPage: BookPage =
    BOOK_PAGES.find((p) => p.pageNumber === currentPageNum) || BOOK_PAGES[0];

  // Fill part handler for interactive coloring
  const handlePartClick = (partId: string) => {
    if (currentTool !== 'fill') return;
    sounds.playPop(soundEnabled);

    setPageFills((prev) => {
      const curPageFills = prev[currentPageNum] || {};
      const newFills = {
        ...curPageFills,
        [partId]: currentColor,
      };

      // Check if animal has enough filled parts for a celebration
      const filledCount = Object.keys(newFills).length;
      if (filledCount === 6) {
        sounds.playFanfare(soundEnabled);
        try {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.7 },
          });
        } catch {}
      }

      return {
        ...prev,
        [currentPageNum]: newFills,
      };
    });
  };

  const handleNextPage = () => {
    if (currentPageNum < TOTAL_PAGES) {
      sounds.playPageFlip(soundEnabled);
      setCurrentPageNum((p) => p + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPageNum > 1) {
      sounds.playPageFlip(soundEnabled);
      setCurrentPageNum((p) => p - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        handleNextPage();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        handlePrevPage();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPageNum, soundEnabled]);

  const handleClearCurrentPage = () => {
    setPageFills((prev) => {
      const copy = { ...prev };
      delete copy[currentPageNum];
      return copy;
    });
    sounds.playPop(soundEnabled);
  };

  const handlePrintCurrentPage = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    setIsExportingPdf(true);
    try {
      await exportBookToPdf((current, total) => {
        setPdfProgress({ current, total });
      });
      sounds.playFanfare(soundEnabled);
    } catch (err) {
      console.error('PDF export error:', err);
    } finally {
      setIsExportingPdf(false);
      setPdfProgress(null);
    }
  };

  const currentAnimal = getAnimalByPage(currentPageNum);
  const isAnimalPage = currentPage.type === 'animal' && currentAnimal;

  // Filtered animals for grid view
  const filteredPages = BOOK_PAGES.filter((p) => {
    if (categoryFilter === 'all' && !searchQuery) return true;
    if (p.type !== 'animal') {
      return categoryFilter === 'all' && !searchQuery;
    }
    const a = getAnimalByPage(p.pageNumber);
    if (!a) return false;
    const matchesCat = categoryFilter === 'all' || a.category.toLowerCase() === categoryFilter.toLowerCase();
    const matchesSearch = !searchQuery || a.name.toLowerCase().includes(searchQuery.toLowerCase()) || a.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900 flex flex-col font-sans selection:bg-rose-200">
      {/* Hidden container for full 36-page browser printing */}
      <PrintAllView childName={childName} childAge={childAge} />

      {/* Top Application Navigation Header (Hidden in Print) */}
      <header
        id="book-header"
        className="no-print bg-white border-b border-neutral-200 sticky top-0 z-40 shadow-xs"
      >
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Logo & Book Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center text-white shadow-sm font-black text-xl">
              🦁
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black text-neutral-900 tracking-tight leading-tight">
                MY FIRST ANIMAL COLOURING BOOK
              </h1>
              <p className="text-xs font-semibold text-neutral-500">
                30 Cute Animals to Colour • 36 Commercial Print Pages (A4)
              </p>
            </div>
          </div>

          {/* View Toggles & Actions */}
          <div className="flex items-center gap-2">
            <div className="bg-neutral-100 p-1 rounded-xl flex items-center gap-1 border border-neutral-200">
              <button
                id="btn-view-single"
                onClick={() => setViewMode('single')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  viewMode === 'single'
                    ? 'bg-white text-neutral-900 shadow-sm border border-neutral-200/60'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Single Page</span>
              </button>

              <button
                id="btn-view-grid"
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  viewMode === 'grid'
                    ? 'bg-white text-neutral-900 shadow-sm border border-neutral-200/60'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>All 36 Pages</span>
              </button>
            </div>

            <button
              id="btn-download-pdf"
              onClick={handleDownloadPdf}
              disabled={isExportingPdf}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs sm:text-sm font-black rounded-xl shadow-sm transition-all flex items-center gap-1.5"
              title="Download full 36-page A4 PDF book for print & commercial sale"
            >
              <FileDown className="w-4 h-4" />
              <span>{isExportingPdf ? `Exporting PDF (${pdfProgress?.current}/${pdfProgress?.total})...` : 'Download 36-Page PDF'}</span>
            </button>

            <button
              id="btn-print-book"
              onClick={() => window.print()}
              className="px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-black rounded-xl shadow-sm transition-all flex items-center gap-1.5"
              title="Print directly to standard printer"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Print Book</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-4 flex flex-col items-center">
        {viewMode === 'single' ? (
          <div className="w-full flex flex-col lg:flex-row items-start justify-center gap-6">
            {/* Left/Main Column: The A4 Page Frame */}
            <div className="flex-1 w-full max-w-[620px] flex flex-col items-center">
              {/* Page Scrubber & Quick Nav */}
              <div
                id="book-navigation-bar"
                className="no-print w-full bg-white border border-neutral-200 rounded-2xl p-3 mb-4 shadow-sm flex items-center justify-between gap-3"
              >
                <button
                  id="btn-prev-page"
                  onClick={handlePrevPage}
                  disabled={currentPageNum <= 1}
                  className="px-3 py-2 bg-neutral-100 hover:bg-neutral-200 disabled:opacity-40 text-neutral-800 font-black text-sm rounded-xl transition-all flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>

                <div className="flex items-center gap-2">
                  <select
                    id="select-page-dropdown"
                    value={currentPageNum}
                    onChange={(e) => {
                      sounds.playPageFlip(soundEnabled);
                      setCurrentPageNum(Number(e.target.value));
                    }}
                    className="px-3 py-1.5 bg-neutral-50 border border-neutral-300 font-extrabold text-xs sm:text-sm rounded-xl text-neutral-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    {BOOK_PAGES.map((p) => {
                      const an = getAnimalByPage(p.pageNumber);
                      const label = an ? `Page ${p.pageNumber}: ${an.name}` : `Page ${p.pageNumber}: ${p.title}`;
                      return (
                        <option key={p.pageNumber} value={p.pageNumber}>
                          {label}
                        </option>
                      );
                    })}
                  </select>
                  <span className="text-xs font-bold text-neutral-400">
                    of {TOTAL_PAGES}
                  </span>
                </div>

                <button
                  id="btn-next-page"
                  onClick={handleNextPage}
                  disabled={currentPageNum >= TOTAL_PAGES}
                  className="px-3 py-2 bg-neutral-100 hover:bg-neutral-200 disabled:opacity-40 text-neutral-800 font-black text-sm rounded-xl transition-all flex items-center gap-1"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Physical A4 Dimension Aspect Ratio Container (1:1.414) */}
              <div
                id="a4-page-viewport"
                className="w-full aspect-[210/297] bg-white rounded-2xl shadow-xl border border-neutral-300 p-2 sm:p-4 flex flex-col justify-center transition-all"
                style={{ maxHeight: '800px' }}
              >
                <PageRenderer
                  page={currentPage}
                  fills={pageFills[currentPageNum] || {}}
                  onPartClick={handlePartClick}
                  currentTool={currentTool}
                  currentColor={currentColor}
                  brushSize={brushSize}
                  isPrintMode={false}
                  onOpenBook={() => setCurrentPageNum(2)}
                  childName={childName}
                  childAge={childAge}
                  onUpdateChildInfo={(name, age) => {
                    setChildName(name);
                    setChildAge(age);
                  }}
                />
              </div>

              {/* Thumbnail Strip underneath */}
              <div className="no-print w-full mt-4 overflow-x-auto py-2 flex items-center gap-2 scrollbar-thin">
                {BOOK_PAGES.map((p) => {
                  const isSelected = p.pageNumber === currentPageNum;
                  const an = getAnimalByPage(p.pageNumber);
                  return (
                    <button
                      key={p.pageNumber}
                      onClick={() => {
                        sounds.playPageFlip(soundEnabled);
                        setCurrentPageNum(p.pageNumber);
                      }}
                      className={`shrink-0 w-12 h-16 rounded-lg border-2 flex flex-col items-center justify-between p-1 transition-all ${
                        isSelected
                          ? 'border-rose-500 bg-rose-50 scale-105 shadow-md ring-2 ring-rose-300'
                          : 'border-neutral-300 bg-white hover:border-neutral-400'
                      }`}
                      title={an ? `Page ${p.pageNumber}: ${an.name}` : `Page ${p.pageNumber}`}
                    >
                      <span className="text-[9px] font-black text-neutral-600">
                        P{p.pageNumber}
                      </span>
                      <span className="text-[8px] font-extrabold text-neutral-800 truncate w-full text-center">
                        {an ? an.name : p.title.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Coloring Toolbar & Animal Information */}
            <div className="w-full lg:w-96 flex flex-col gap-4 no-print">
              {/* Interactive Coloring Controls */}
              <ColoringToolbar
                currentTool={currentTool}
                currentColor={currentColor}
                brushSize={brushSize}
                onToolChange={setCurrentTool}
                onColorChange={setCurrentColor}
                onBrushSizeChange={setBrushSize}
                onClearPage={handleClearCurrentPage}
                onPrintPage={handlePrintCurrentPage}
                soundEnabled={soundEnabled}
                onToggleSound={() => setSoundEnabled(!soundEnabled)}
              />

              {/* Animal Fun Fact Card for Kids & Parents */}
              {isAnimalPage && (
                <div className="bg-amber-50/70 border-2 border-amber-200 rounded-2xl p-4 text-amber-950 shadow-xs">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <h3 className="text-sm font-black uppercase tracking-wider text-amber-900">
                      Animal Fun Fact: {currentAnimal.name}
                    </h3>
                  </div>
                  <p className="text-sm font-bold text-amber-900 leading-relaxed mb-2">
                    "{currentAnimal.funFact}"
                  </p>
                  <div className="flex items-center justify-between text-xs font-black text-amber-700 pt-2 border-t border-amber-200">
                    <span>Category: {currentAnimal.category}</span>
                    <span>Sound: {currentAnimal.sound}</span>
                  </div>
                </div>
              )}

              {/* Commercial Print Specifications Badge */}
              <div className="bg-white border border-neutral-200 rounded-2xl p-4 text-xs font-semibold text-neutral-600 shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-black text-neutral-900 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Commercial Print Specifications</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] font-bold">
                  <div>• Format: A4 (210 × 297 mm)</div>
                  <div>• Orientation: Portrait</div>
                  <div>• Outlines: 5.5px Solid Black</div>
                  <div>• Resolution: 300 DPI Vector</div>
                  <div>• Total Pages: 36 Exact</div>
                  <div>• Age Target: 3–6 Years</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Grid View: All 36 Pages Gallery */
          <div className="w-full">
            {/* Grid Filters */}
            <div className="bg-white border border-neutral-200 rounded-2xl p-4 mb-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-black text-neutral-500 uppercase tracking-wider">
                  Category:
                </span>
                {['all', 'Wild', 'Safari', 'Farm', 'Pets', 'Jungle', 'Forest', 'Australian'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                      categoryFilter.toLowerCase() === cat.toLowerCase()
                        ? 'bg-rose-500 text-white shadow-xs'
                        : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                    }`}
                  >
                    {cat === 'all' ? 'All 36 Pages' : cat}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Search animal (e.g. Lion)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="px-3 py-1.5 bg-neutral-50 border border-neutral-300 rounded-xl text-xs font-bold focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>

            {/* 36-Page Grid Display */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filteredPages.map((page) => {
                const an = getAnimalByPage(page.pageNumber);
                const hasCustomFills = Boolean(pageFills[page.pageNumber] && Object.keys(pageFills[page.pageNumber]).length > 0);

                return (
                  <div
                    key={page.pageNumber}
                    onClick={() => {
                      setCurrentPageNum(page.pageNumber);
                      setViewMode('single');
                      sounds.playPop(soundEnabled);
                    }}
                    className="group relative aspect-[210/297] bg-white border-2 border-neutral-300 hover:border-rose-500 rounded-xl p-2 shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div className="flex justify-between items-center text-[10px] font-black text-neutral-400">
                      <span>P{page.pageNumber}</span>
                      {hasCustomFills && (
                        <span className="w-2 h-2 rounded-full bg-emerald-500" title="Coloured" />
                      )}
                    </div>

                    <div className="flex-1 my-1 flex items-center justify-center overflow-hidden pointer-events-none">
                      <PageRenderer
                        page={page}
                        fills={pageFills[page.pageNumber] || {}}
                        isPrintMode={true}
                        childName={childName}
                        childAge={childAge}
                      />
                    </div>

                    <div className="text-center font-black text-xs text-neutral-900 truncate">
                      {an ? an.name : page.title}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
export default App;
