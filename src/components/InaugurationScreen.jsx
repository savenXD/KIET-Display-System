import React, { useEffect } from 'react';
import { motion as Motion } from 'framer-motion';
import { FloatingShapes } from './BackgroundElements'; 

const InaugurationScreen = ({ 
  isSystemReady, 
  isError, 
  loadingStatus, 
  onInaugurate, 
  onRetry 
}) => {

  useEffect(() => {
    if (isSystemReady && !isError) {
      const timer = setTimeout(() => {
        onInaugurate();
      }, 500); 
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSystemReady, isError]); 

  return (
    <Motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="absolute inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#F8F9FA]"
    >
      {/* Floating Shapes */}
      <FloatingShapes />

      {/* Main Card */}
      <Motion.div
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="relative z-50 p-12 rounded-3xl border border-gray-200 shadow-xl bg-white/95 max-w-2xl w-full mx-4 flex flex-col items-center text-center"
      >
        
        {/* Logo */}
        <Motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-5 rounded-2xl shadow-md mb-8 border border-gray-100"
        >
          <img 
            src="https://www.kiet.edu/favicon.ico" 
            className="h-20 w-20 object-contain" 
            alt="KIET Logo" 
          />
        </Motion.div>

        {/* Text */}
        <Motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-5xl font-black tracking-widest text-[#2C3E50] uppercase drop-shadow-sm mb-2">
            KIET University
          </h1>
          <div className="h-1 w-24 bg-[#E67E22] mx-auto mb-4 rounded-full"></div>
          <p className="text-[#E67E22] text-sm font-bold tracking-[0.6em] uppercase">
            Department of Computer Science
          </p>
        </Motion.div>

        {/* Status Indicator */}
        <div className="mt-12 relative flex justify-center items-center">
          <div
            className={`
              relative px-12 py-5 rounded-full font-black text-lg tracking-widest uppercase 
              transition-colors duration-200 flex items-center gap-3 z-10
              border-2 overflow-hidden
              ${
                isSystemReady
                  ? "border-[#2C3E50] text-[#2C3E50] bg-gray-50 shadow-md"
                  : isError
                    ? "border-red-500 text-red-500 bg-red-50 cursor-pointer hover:bg-red-100"
                    : "border-gray-300 text-gray-500 bg-white"
              }
            `}
            onClick={isError ? onRetry : undefined} 
          >
            {isSystemReady ? (
              <Motion.span
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="flex items-center gap-3"
              >
                <span className="text-[#E67E22]">✦</span> 
                System Ready 
                <span className="text-[#E67E22]">✦</span>
              </Motion.span>
            ) : isError ? (
               <span className="flex items-center gap-3">
                 <span>Retry Connection</span>
               </span>
            ) : (
              <span className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                <span>Initializing...</span>
              </span>
            )}
          </div>
        </div>

        {/* Footer Status */}
        <Motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="mt-8 text-xs text-[#2C3E50]/70 font-mono uppercase tracking-wider"
        >
          {isSystemReady 
            ? "All API Fetched • Launching Display" 
            : isError 
              ? "⚠ Internet Connectivity Issue | Slow Internet" 
              : loadingStatus || "Fetching Remote Assets..."}
        </Motion.p>
      </Motion.div>
    </Motion.div>
  );
};

export default InaugurationScreen;