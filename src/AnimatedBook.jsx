import React from 'react';
import { motion } from 'framer-motion';

export default function AnimatedBook({ title = "Chapter & Crust", color = "from-amber-700 to-amber-900" }) {
  return (
    <div className="relative group cursor-pointer perspective-[1200px] flex items-center justify-center p-4 select-none">
      {/* 3D Book Container */}
      <motion.div 
        className="relative w-44 h-56 transition-transform duration-700 ease-out preserve-3d group-hover:[transform:rotateY(-30deg)_rotateX(10deg)_scale(1.05)] shadow-xl group-hover:shadow-2xl rounded-r-lg"
      >
        {/* Back Cover */}
        <div className="absolute inset-0 bg-stone-900 rounded-r-md border-r border-stone-700 [transform:translateZ(-16px)] shadow-md" />

        {/* Stacked Interior Depth */}
        <div className="absolute inset-y-1 left-2 right-1 bg-amber-50/90 rounded-r-sm [transform:translateZ(-12px)] border-r border-stone-300" />
        <div className="absolute inset-y-1.5 left-2 right-1.5 bg-amber-50/95 rounded-r-sm [transform:translateZ(-8px)] border-r border-stone-300" />
        
        {/* Flipping Page Layer 1 */}
        <motion.div 
          className="absolute inset-y-1 left-2 right-2 bg-stone-100 rounded-r-sm p-3 origin-left preserve-3d border-r border-stone-300 flex flex-col justify-between transition-transform duration-700 ease-out group-hover:[transform:rotateY(-50deg)] shadow-sm"
        >
          <div className="text-[9px] font-serif text-stone-700 leading-tight space-y-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
            <p className="font-bold text-amber-800">§ I. Sourdough Notes</p>
            <p>Slow fermentation unlocks nuanced crumb structure and aroma...</p>
            <div className="h-0.5 w-full bg-stone-200" />
            <p>Stone-ground heritage wheat preserves natural enzymes.</p>
          </div>
          <span className="text-[8px] font-mono text-stone-400 self-end">p. 07</span>
        </motion.div>

        {/* Flipping Page Layer 2 */}
        <motion.div 
          className="absolute inset-y-1 left-2 right-2 bg-amber-50 rounded-r-sm p-3 origin-left preserve-3d border-r border-stone-300 flex flex-col justify-between transition-transform duration-700 ease-out delay-75 group-hover:[transform:rotateY(-25deg)] shadow-sm"
        >
          <div className="text-[9px] font-serif text-stone-600 leading-tight space-y-1.5">
            <p className="font-bold text-stone-800">Daily Batch No. 44</p>
            <p>Cardamom morning knots baked at golden threshold.</p>
          </div>
          <span className="text-[8px] font-mono text-stone-400 self-end">p. 08</span>
        </motion.div>

        {/* Front Cover that Swings Open */}
        <motion.div 
          className={`absolute inset-0 bg-gradient-to-br ${color} rounded-r-md rounded-l-sm p-4 origin-left preserve-3d border-l-4 border-amber-950 transition-transform duration-700 ease-out group-hover:[transform:rotateY(-135deg)] shadow-lg flex flex-col justify-between text-amber-100`}
        >
          <div className="absolute left-2 inset-y-0 w-px bg-amber-400/20" />
          
          <div className="relative pl-3">
            <div className="text-[10px] font-mono uppercase tracking-widest text-amber-300/80">Est. 2026</div>
            <h4 className="font-serif font-bold text-base mt-2 leading-snug text-white drop-shadow-sm">
              {title}
            </h4>
          </div>

          <div className="relative pl-3 flex items-center justify-between">
            <span className="text-2xl">📖</span>
            <span className="text-[9px] font-mono text-amber-200/70 uppercase">Vol. I</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}