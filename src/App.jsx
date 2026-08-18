import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Coffee, Sun, Moon, ArrowRight, Sparkles, Compass, Bookmark, Clock, ShoppingBag } from 'lucide-react';
import AnimatedBook from './AnimatedBook.jsx';

const CATALOG = [
  {
    id: 'book-1',
    category: 'Curated Read',
    title: 'The Architecture of Solitude',
    author: 'Eleni Vance',
    tagline: 'A photographic & prose journey through modernist coastal sanctuaries.',
    detail: 'Hardcover • 288 pages • 100% Recycled Cotton Paper',
    pairing: 'Cardamom Morning Bun',
    price: '$34',
    badge: 'Staff Selection',
  },
  {
    id: 'food-1',
    category: 'Daily Bake',
    title: 'Wild Yeast Cardamom Knot',
    author: 'Batch No. 44',
    tagline: '72-hour cold fermented dough laced with whole crushed green pods and Swedish pearl sugar.',
    detail: 'Baked fresh daily at 6:00 AM • Stone-milled heritage wheat',
    pairing: 'Slow-Drip Ethiopian Yirgacheffe',
    price: '$6.50',
    badge: 'Oven Limited',
  },
  {
    id: 'book-2',
    category: 'Curated Read',
    title: 'Notes on Sourdough & Silence',
    author: 'Chef Julien Meyer',
    tagline: 'Essays on microbiology, patience, and finding rhythm in kitchen routines.',
    detail: 'Paperback • First Edition • Hand-numbered print',
    pairing: 'Malted Rye Loaf',
    price: '$22',
    badge: 'New Release',
  }
];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedItem, setSelectedItem] = useState(CATALOG[0]);
  const [easterEggActive, setEasterEggActive] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Easter Egg: Type 'BAKE' or 'BOOK' on your keyboard
  useEffect(() => {
    let buffer = '';
    const handleKeyDown = (e) => {
      buffer = (buffer + e.key).slice(-4).toUpperCase();
      if (buffer === 'BAKE' || buffer === 'BOOK') {
        setEasterEggActive(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 antialiased selection:bg-amber-500 selection:text-white ${darkMode ? 'bg-stone-950 text-stone-100' : 'bg-stone-50 text-stone-900'}`}>
      
      {/* Navbar */}
      <nav className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between border-b border-stone-200 dark:border-stone-800/80">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-amber-500/10 dark:bg-amber-400/10 border border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
            <BookOpen className="w-5 h-5" />
          </div>
          <span className="font-serif font-bold tracking-tight text-lg">
            Chapter <span className="text-amber-600 dark:text-amber-400 font-light">&</span> Crust
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-900 transition-colors"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-stone-600" />}
          </button>
          <a href="#pairing-station" className="text-sm font-medium px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white transition-all shadow-sm">
            View Today's Shelf
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 mb-6">
            <Sparkles className="w-3.5 h-3.5" /> Slow Living • Wild Fermentation • Curated Lit
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif font-medium tracking-tight leading-tight mb-6 text-balance">
            Where thoughtful prose meets warm heritage flour.
          </h1>
          <p className="text-lg text-stone-600 dark:text-stone-400 max-w-2xl mx-auto mb-8 font-normal leading-relaxed text-balance">
            An independent library and micro-bakery. Every week we pair hand-selected titles with fresh morning bakes milled from single-origin grains.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3.5 justify-center mb-12">
            <a href="#pairing-station" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-stone-900 text-stone-50 dark:bg-amber-500 dark:text-stone-950 font-medium hover:opacity-90 transition-all">
              Explore Pairings <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#philosophy" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-stone-300 dark:border-stone-800 font-medium hover:bg-stone-100 dark:hover:bg-stone-900 transition-all">
              Our Mill & Press Philosophy
            </a>
          </div>

          {/* Interactive 3D Hover Books Section */}
          <div className="flex flex-wrap justify-center items-center gap-8 py-4">
            <div className="flex flex-col items-center">
              <AnimatedBook title="Notes on Silence" color="from-stone-800 to-stone-950" />
              <span className="text-xs font-mono text-stone-500 dark:text-stone-400 mt-2">Hover over cover ↗</span>
            </div>
            <div className="flex flex-col items-center">
              <AnimatedBook title="Art of Ferment" color="from-amber-800 to-amber-950" />
              <span className="text-xs font-mono text-stone-500 dark:text-stone-400 mt-2">Hover over cover ↗</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Interactive Daily Pairing Showcase */}
      <section id="pairing-station" className="max-w-5xl mx-auto px-6 py-12">
        <div className="rounded-3xl border border-stone-200 dark:border-stone-800/80 bg-white/70 dark:bg-stone-900/60 backdrop-blur-xl overflow-hidden shadow-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
            <div>
              <h2 className="font-serif text-2xl font-semibold">Today's Daily Pairing Station</h2>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">Select an item below to inspect ingredients and literary specs</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATALOG.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className={`text-xs font-mono px-3 py-2 rounded-xl transition-all ${
                    selectedItem.id === item.id 
                      ? 'bg-amber-600 text-white font-medium shadow-sm' 
                      : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
                  }`}
                >
                  {item.title.length > 18 ? item.title.substring(0, 18) + '...' : item.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
            <div className="flex flex-col justify-between p-6 rounded-2xl bg-stone-100 dark:bg-stone-950/70 border border-stone-200 dark:border-stone-800/80">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                    {selectedItem.badge}
                  </span>
                  <span className="font-mono font-bold text-lg text-amber-600 dark:text-amber-400">{selectedItem.price}</span>
                </div>
                <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-1">
                  {selectedItem.category} • {selectedItem.author}
                </div>
                <h3 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-50 mb-3">
                  {selectedItem.title}
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed mb-6">
                  {selectedItem.tagline}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-200 dark:border-stone-800/60 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 font-mono">
                <span>{selectedItem.detail}</span>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-5 p-6 rounded-2xl bg-amber-500/5 dark:bg-amber-500/5 border border-amber-500/20">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-mono text-xs uppercase tracking-wider font-semibold">
                <Coffee className="w-4 h-4" /> Sommelier Pairing Note
              </div>
              <h4 className="text-xl font-serif font-medium text-stone-900 dark:text-stone-100">
                Recommended to enjoy alongside:
              </h4>
              <div className="p-4 rounded-xl bg-white/80 dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                <div className="font-serif font-bold text-base text-amber-600 dark:text-amber-400">
                  {selectedItem.pairing}
                </div>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                  Balanced flavor notes designed to complement long afternoon reading sessions.
                </p>
              </div>
              <button 
                onClick={() => alert(`Reserved "${selectedItem.title}" for pickup today!`)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-950 font-medium text-sm hover:opacity-90 transition-all shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" /> Reserve for Today's Pick-up
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="font-serif text-3xl font-medium tracking-tight mb-8 text-center sm:text-left">
          Crafted with Patience
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white/50 dark:bg-stone-900/30">
            <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400 mb-4" />
            <h3 className="font-serif font-semibold text-lg mb-2">72-Hour Fermentation</h3>
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">Natural wild sourdough cultures, slow proofed to ensure depth of aroma and gut-friendly digestion.</p>
          </div>
          <div className="p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white/50 dark:bg-stone-900/30">
            <Bookmark className="w-5 h-5 text-amber-600 dark:text-amber-400 mb-4" />
            <h3 className="font-serif font-semibold text-lg mb-2">Small Press Titles</h3>
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">No algorithmic bestsellers. Every shelf is stocked from independent publishers and artisanal bookbinders.</p>
          </div>
          <div className="p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white/50 dark:bg-stone-900/30">
            <Compass className="w-5 h-5 text-amber-600 dark:text-amber-400 mb-4" />
            <h3 className="font-serif font-semibold text-lg mb-2">Zero Pre-ground Flours</h3>
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">Milled on-site daily with our Austrian granite stone mill using single-origin heirloom wheat.</p>
          </div>
        </div>
      </section>

      {/* Easter Egg Modal */}
      <AnimatePresence>
        {easterEggActive && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 m-auto w-fit h-fit max-w-sm p-6 rounded-3xl bg-stone-900 text-stone-100 border border-amber-500/50 shadow-2xl z-50 text-center"
          >
            <div className="text-3xl mb-2">🥐 📖</div>
            <h3 className="font-serif font-bold text-lg text-amber-400">Secret Baker's Proofing Room!</h3>
            <p className="text-xs text-stone-300 mt-2 font-mono">
              You unlocked the secret prompt by typing the keyword on your keyboard.
            </p>
            <button 
              onClick={() => setEasterEggActive(false)}
              className="mt-5 px-5 py-2 rounded-xl bg-amber-600 text-xs font-semibold text-white hover:bg-amber-500 transition-colors"
            >
              Back to Storefront
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}