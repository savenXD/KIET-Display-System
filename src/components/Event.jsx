import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { resolveImageUrl } from '../utils/imageHelper';

const Event = ({ preFetchedData = [], slideIndex = 0 }) => {
  const [tier, setTier] = useState(1);
  const [isDeadLink, setIsDeadLink] = useState(false);

  // --- EXPIRATION DATE LOGIC ---
  const activeEvents = useMemo(() => {
    return preFetchedData.filter(item => {
      const dateKey = Object.keys(item).find(k => k.toLowerCase().includes("target display"));
      const dateStr = dateKey ? item[dateKey] : null;

      if (!dateStr || dateStr.trim() === "") return true;

      const parts = dateStr.trim().split(/[-/]/);
      
      if (parts.length === 3) {
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1;
        let year = parseInt(parts[2], 10);
        
        if (year < 100) year += 2000;

        const expiryDate = new Date(year, month, day, 23, 59, 59); 
        const now = new Date();
        
        return now <= expiryDate;
      }

      return true; 
    });
  }, [preFetchedData]);

  // Reset errors when the slide changes
  useEffect(() => {
    setTier(1);
    setIsDeadLink(false);
  }, [slideIndex]);

  if (!activeEvents || activeEvents.length === 0) {
    return (
      <div className="relative h-screen w-full bg-[#F8F9FA] flex flex-col items-center justify-center overflow-hidden text-[#2C3E50]">
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.3]"
          style={{ backgroundImage: 'radial-gradient(circle, #94a3b8 2px, transparent 2px)', backgroundSize: '30px 30px' }}
        />
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 flex flex-col items-center text-center p-8 bg-white/90 border border-gray-200 rounded-[3rem] shadow-xl max-w-lg mx-4"
        >
          <div className="bg-white p-6 rounded-full shadow-lg mb-8 ring-4 ring-gray-50">
            <svg className="w-12 h-12 text-[#E67E22]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#2C3E50] mb-4">
            No Events<br/>Lined Up
          </h2>
          <div className="h-1 w-16 bg-[#E67E22] rounded-full mb-6"></div>
          <p className="text-gray-500 font-bold tracking-widest uppercase text-xs md:text-sm">
            Stay tuned for upcoming activities
          </p>
        </motion.div>
      </div>
    );
  }

  const actualIndex = slideIndex % activeEvents.length;
  const item = activeEvents[actualIndex];
  
  const rawUrl = item["Upload your Poster Image (JPEG/PNG recommended) or Short Video (MP4/MOV recommended)"];
  const type = item["Select Content Type"]?.toLowerCase() || "";
  const isVideo = type.includes("video") || type.includes("clip");
  
  const resolved = resolveImageUrl(rawUrl);
  let mediaSrc = rawUrl;
  if (isVideo && resolved?.fileId) {
      mediaSrc = `https://drive.google.com/uc?export=download&id=${resolved.fileId}`;
  } else if (resolved) {
      mediaSrc = tier === 1 ? resolved.tier1 : tier === 2 ? resolved.tier2 : resolved.tier3;
  }

  const handleImageError = () => {
    if (tier < 3) {
      setTier(prev => prev + 1);
    } else {
      setIsDeadLink(true);
    }
  };

  return (
    <div className="relative h-screen w-full bg-[#F8F9FA] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.3]"
        style={{
             backgroundImage: 'radial-gradient(circle, #94a3b8 2px, transparent 2px)', 
             backgroundSize: '30px 30px' 
        }}
      />

      <AnimatePresence mode='wait'>
        <motion.div 
          key={`event-${actualIndex}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative z-10 w-full h-full flex flex-col items-center justify-center p-12 md:p-20"
        >
          {isDeadLink ? (
             <div className="text-red-500 font-mono text-sm bg-red-50 p-6 rounded-2xl border border-red-200 text-center shadow-md">
                 Media Not Accessible
             </div>
          ) : isVideo ? (
            <video 
               src={mediaSrc} 
               className="max-h-[85vh] max-w-full object-contain drop-shadow-2xl rounded-xl" 
               autoPlay muted loop playsInline 
               onError={() => setIsDeadLink(true)}
            />
          ) : (
            <img 
               src={mediaSrc} 
               referrerPolicy="no-referrer"
               className="max-h-[85vh] max-w-full object-contain drop-shadow-2xl rounded-xl ring-8 ring-white" 
               alt="Event Poster"
               onError={handleImageError}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Event;