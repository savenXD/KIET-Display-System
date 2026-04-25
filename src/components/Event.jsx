import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const getDriveId = (url) => {
  if (!url) return null;
  let id = null;
  try {
    if (url.includes('id=')) {
      id = new URL(url).searchParams.get('id');
    } else if (url.includes('/d/')) {
      const parts = url.split('/d/');
      if (parts[1]) id = parts[1].split('/')[0];
    }
  } catch (e) {
    console.error("ID Parse Error:", e);
  }
  return id;
};

const Event = ({ preFetchedData = [], slideIndex = 0 }) => {
  const [imgError, setImgError] = useState(false);
  const [isDeadLink, setIsDeadLink] = useState(false);

  // --- EXPIRATION DATE LOGIC ---
  // We use useMemo so we only calculate the active events when the raw data changes
  const activeEvents = useMemo(() => {
    return preFetchedData.filter(item => {
      // Find the key dynamically so it won't break if you slightly rename the column
      const dateKey = Object.keys(item).find(k => k.toLowerCase().includes("target display"));
      const dateStr = dateKey ? item[dateKey] : null;

      // If there's no date entered, assume it displays forever
      if (!dateStr || dateStr.trim() === "") return true;

      // Parse the DD-MM-YYYY or DD-MM-YY string (Handles both '-' and '/' separators)
      const parts = dateStr.trim().split(/[-/]/);
      
      if (parts.length === 3) {
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1; // JavaScript months are 0-indexed
        let year = parseInt(parts[2], 10);
        
        // Handle YY format (e.g., "26" becomes "2026")
        if (year < 100) year += 2000;

        // Set the expiry to the very last millisecond of the target day
        const expiryDate = new Date(year, month, day, 23, 59, 59); 
        const now = new Date();
        
        // If today is past the expiry date, return false (remove it from the list)
        return now <= expiryDate;
      }

      // If the user typed the date in completely wrong, fail gracefully and show the event
      return true; 
    });
  }, [preFetchedData]);

  // Reset errors when the slide changes
  useEffect(() => {
    setImgError(false);
    setIsDeadLink(false);
  }, [slideIndex]);

  // --- PREMIUM "NO EVENTS" UI ---
  if (!activeEvents || activeEvents.length === 0) {
    return (
      <div className="relative h-screen w-full bg-[#F8F9FA] flex flex-col items-center justify-center overflow-hidden text-[#2C3E50]">
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.3]"
          style={{ backgroundImage: 'radial-gradient(circle, #94a3b8 2px, transparent 2px)', backgroundSize: '30px 30px' }}
        />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center text-center p-8 bg-white/50 backdrop-blur-xl border border-white rounded-[3rem] shadow-2xl max-w-lg mx-4"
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

  // --- SAFE CURRENT ITEM CALCULATION ---
  const actualIndex = slideIndex % activeEvents.length;
  const item = activeEvents[actualIndex];
  
  const rawUrl = item["Upload your Poster Image (JPEG/PNG recommended) or Short Video (MP4/MOV recommended)"];
  const type = item["Select Content Type"]?.toLowerCase() || "";
  const isVideo = type.includes("video") || type.includes("clip");
  const driveId = getDriveId(rawUrl);

  // --- MEDIA STRATEGY ---
  let mediaSrc = "";
  if (isVideo && driveId) {
      mediaSrc = `https://drive.google.com/uc?export=download&id=${driveId}`;
  } else if (driveId) {
      mediaSrc = !imgError 
        ? `https://drive.google.com/thumbnail?id=${driveId}&sz=w1000` 
        : `https://drive.google.com/uc?export=view&id=${driveId}`;
  } else {
      mediaSrc = rawUrl;
  }

  return (
    <div className="relative h-screen w-full bg-[#F8F9FA] flex items-center justify-center overflow-hidden">
      
      {/* Static Background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.3]"
        style={{
             backgroundImage: 'radial-gradient(circle, #94a3b8 2px, transparent 2px)', 
             backgroundSize: '30px 30px' 
        }}
      />

      <AnimatePresence mode='wait'>
        <motion.div 
          key={`event-${actualIndex}`} // Using actualIndex to force re-render on change
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative z-10 w-full h-full flex flex-col items-center justify-center p-12 md:p-20"
        >
          {isDeadLink ? (
             <div className="text-red-400 font-mono text-sm bg-gray-50 p-4 rounded border border-red-200 text-center">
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
               onError={() => {
                   if (!imgError) {
                       setImgError(true);
                   } else {
                       setIsDeadLink(true);
                   }
               }}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Event;