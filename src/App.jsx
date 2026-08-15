import React, { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

// --- COMPONENT IMPORTS ---
import News from './components/News';
import Award from './components/Award';
import Event from './components/Event';
import Opor from './components/Opor';
import FlexProject from './components/FlexProject';
import QuoteSubmission from './components/QuoteSubmission';
import InaugurationScreen from './components/InaugurationScreen';
import { NoiseOverlay, BackgroundSVG } from './components/BackgroundElements';
import { HARDCODED_FALLBACK_NEWS } from './data/hardcodedNews';

// Toggle flags for optional slides
const SHOW_INTERNSHIP_PAGE = false;
const SHOW_QUOTE_SUBMISSION_PAGE = false; // Set to true when permission is granted

const filterActiveEvents = (events) => {
  if (!Array.isArray(events)) return [];
  return events.filter(item => {
    if (!item) return false;
    const mediaKey = "Upload your Poster Image (JPEG/PNG recommended) or Short Video (MP4/MOV recommended)";
    const hasMedia = item[mediaKey];
    if (!hasMedia || typeof hasMedia !== 'string' || hasMedia.trim() === "") return false;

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
};

const App = () => {
  // --- CENTRALIZED DATA STATES ---
  const [newsList, setNewsList] = useState([]);
  const [awardsList, setAwardsList] = useState([]);
  const [eventsList, setEventsList] = useState([]);

  // Connection States
  const [isError, setIsError] = useState(false);
  const [isFallbackMode, setIsFallbackMode] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState("Initializing...");

  // App Logic States
  const [isInaugurated, setIsInaugurated] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);

  // Slideshow States
  const [currentIndex, setCurrentIndex] = useState(0);
  const [awardIndex, setAwardIndex] = useState(0);
  const [eventIndex, setEventIndex] = useState(0);
  const [page, setPage] = useState(0);
  const [progressKey, setProgressKey] = useState(0);
  const [currentTime, setCurrentTime] = useState(new Date());

  const timerRef = useRef(null);

  // Filter Active Events & Awards
  const activeEventsList = React.useMemo(() => {
    return filterActiveEvents(eventsList);
  }, [eventsList]);

  const hasActiveEvents = activeEventsList.length > 0;
  const hasAwards = awardsList.length > 0;

  // --- 1. ROBUST DATA FETCHING ---
  const fetchAllData = useCallback(async () => {
    setIsLaunching(true);
    setIsError(false);
    setIsFallbackMode(false);
    setLoadingStatus("Connecting to Server...");

    try {
      const results = await Promise.allSettled([
        axios.get('https://api.krishnaaggarwal.com/kietdata/latest-news?limit=7'),
        axios.get('https://api.krishnaaggarwal.com/kietdata/filter?year=1'),
        axios.get('https://api.krishnaaggarwal.com/kietdata/led')
      ]);

      const [newsRes, awardsRes, eventsRes] = results;

      if (newsRes.status === 'fulfilled' && Array.isArray(newsRes.value.data) && newsRes.value.data.length > 0) {
        setNewsList(newsRes.value.data);
        setIsFallbackMode(false);
      } else {
        setNewsList(HARDCODED_FALLBACK_NEWS);
        setIsFallbackMode(true);
      }
      
      // --- UPDATED AWARDS FILTERING LOGIC ---
      if (awardsRes.status === 'fulfilled') {
        const imageKey = "Google drive Link of event pictures for magazine /website updation(sharing mode should be on)";

        let validAwards = awardsRes.value.data.filter(item => {
          const sName = item["Student Name"] || "";
          const tNameKey = Object.keys(item).find(k => k.toLowerCase().includes("team name"));
          const teamNameVal = tNameKey ? (item[tNameKey] || "") : "";
          const rollNo = item["Student University Roll Number"] || "";

          if (sName.includes("Outside State") || sName.includes("Inside State")) return false;

          const hasName = sName.trim() !== "" || teamNameVal.trim() !== "";
          const hasValidRollNo = rollNo.trim().length > 5;

          return hasName && hasValidRollNo;
        });

        validAwards.reverse();

        validAwards.sort((a, b) => {
          const hasImageA = a[imageKey] && a[imageKey].trim() !== "" ? 1 : 0;
          const hasImageB = b[imageKey] && b[imageKey].trim() !== "" ? 1 : 0;
          return hasImageB - hasImageA; 
        });

        setAwardsList(validAwards.slice(0, 10));
      }

      if (eventsRes.status === 'fulfilled') {
        const validEvents = eventsRes.value.data.filter(item =>
          item["Upload your Poster Image (JPEG/PNG recommended) or Short Video (MP4/MOV recommended)"]
        );
        setEventsList(validEvents.reverse());
      }

    } catch (error) {
      console.error("Critical Failure - Using Fallback News:", error);
      setNewsList(HARDCODED_FALLBACK_NEWS);
      setIsFallbackMode(true);
    } finally {
      setIsLaunching(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const isSystemReady = newsList.length > 0 || awardsList.length > 0 || hasActiveEvents;

  // --- 2. STARTUP LOGIC ---
  const handleInauguration = useCallback(() => {
    setIsInaugurated(true);
    setProgressKey(prev => prev + 1);
  }, []);

  // --- 3. SLIDESHOW HANDLERS ---
  const handleNext = useCallback(() => {
    setPage((prevPage) => {
      if (prevPage === 0) {
        if (hasAwards) return 1;
        if (hasActiveEvents) return 2;
        return 3;
      } else if (prevPage === 1) {
        if (hasActiveEvents) return 2;
        return 3;
      } else if (prevPage === 2) {
        return 3;
      } else if (prevPage === 3) {
        if (SHOW_QUOTE_SUBMISSION_PAGE) return 4;
        if (SHOW_INTERNSHIP_PAGE) return 5;
        setCurrentIndex((prevIdx) => (prevIdx + 1) % (newsList.length || 1));
        setAwardIndex((prev) => prev + 1);
        setEventIndex((prev) => prev + 1);
        return 0;
      } else if (prevPage === 4) {
        if (SHOW_INTERNSHIP_PAGE) return 5;
        setCurrentIndex((prevIdx) => (prevIdx + 1) % (newsList.length || 1));
        setAwardIndex((prev) => prev + 1);
        setEventIndex((prev) => prev + 1);
        return 0;
      } else {
        setCurrentIndex((prevIdx) => (prevIdx + 1) % (newsList.length || 1));
        setAwardIndex((prev) => prev + 1);
        setEventIndex((prev) => prev + 1);
        return 0;
      }
    });
    setProgressKey(prev => prev + 1);
  }, [newsList.length, hasAwards, hasActiveEvents]);

  const handlePrev = useCallback(() => {
    setPage((prevPage) => {
      if (prevPage === 0) {
        setCurrentIndex((prevIdx) => prevIdx === 0 ? (newsList.length || 1) - 1 : prevIdx - 1);
        setAwardIndex((prev) => Math.max(0, prev - 1));
        setEventIndex((prev) => Math.max(0, prev - 1));
        if (SHOW_INTERNSHIP_PAGE) return 5;
        if (SHOW_QUOTE_SUBMISSION_PAGE) return 4;
        return 3;
      } else if (prevPage === 1) {
        return 0;
      } else if (prevPage === 2) {
        if (hasAwards) return 1;
        return 0;
      } else if (prevPage === 3) {
        if (hasActiveEvents) return 2;
        if (hasAwards) return 1;
        return 0;
      } else if (prevPage === 4) {
        return 3;
      } else {
        if (SHOW_QUOTE_SUBMISSION_PAGE) return 4;
        return 3;
      }
    });
    setProgressKey(prev => prev + 1);
  }, [newsList.length, hasAwards, hasActiveEvents]);

  const getSlideDuration = useCallback((pageIndex) => {
    return (pageIndex === 3 || pageIndex === 4) ? 15000 : 10000;
  }, []);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (isInaugurated) {
      const duration = getSlideDuration(page);
      timerRef.current = setInterval(() => {
        handleNext();
      }, duration);
    }
  }, [handleNext, isInaugurated, page, getSlideDuration]);

  // Start the slideshow timer once inaugurated or when page changes
  useEffect(() => {
    if (isInaugurated) {
      resetTimer();
    }
  }, [isInaugurated, resetTimer, page]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isInaugurated) return;
    const handleKeyDown = (event) => {
      const key = event.key.toLowerCase();
      if (key === 'n' || event.key === 'ArrowRight') {
        handleNext();
        resetTimer();
      }
      if (key === 'p' || event.key === 'ArrowLeft') {
        handlePrev();
        resetTimer();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleNext, handlePrev, resetTimer, isInaugurated]);

  return (
    <div className="h-screen w-full bg-[#F8F9FA] relative overflow-hidden font-sans text-[#2C3E50]">

      {/* GLOBAL BACKGROUND LAYERS */}
      <BackgroundSVG />
      <NoiseOverlay />

      {/* --- INAUGURATION SCREEN OVERLAY --- */}
      <AnimatePresence>
        {!isInaugurated && (
          <InaugurationScreen
            isSystemReady={isSystemReady}
            isError={isError}
            loadingStatus={loadingStatus}
            onInaugurate={handleInauguration}
            onRetry={fetchAllData}
          />
        )}
      </AnimatePresence>

      {/* --- MAIN DISPLAY CONTENT --- */}
      <div className={`transition-opacity duration-500 ${isInaugurated ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>

        {/* Progress Bar */}
        <div className="absolute rounded-2xl top-0 left-0 w-full h-1.5 z-50 bg-[#2C3E50]/5">
          {isInaugurated && (
            <motion.div
              key={progressKey}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: getSlideDuration(page) / 1000, ease: "linear" }}
              className="h-full bg-gradient-to-r from-[#E67E22] to-[#F39C12] shadow-[0_0_15px_rgba(230,126,34,0.6)]"
            />
          )}
        </div>

        {/* Header Left */}
        <div className="absolute top-10 left-12 z-50 flex items-center gap-4">
          <div className="bg-[#2C3E50] text-white p-2 rounded-lg shadow-xl ring-1 ring-white/50">
            <img src="https://www.kiet.edu/favicon.ico" className='h-8 w-9 brightness-200 contrast-200 grayscale' alt="Kiet Logo" />
          </div>
          <div>
            <h3 className="font-black text-xl leading-none tracking-wider uppercase text-[#2C3E50]">KIET UNIVERSITY</h3>
            <p className="text-[#E67E22] text-xs font-bold tracking-[0.3em] uppercase">CS DEPARTMENT</p>
          </div>
        </div>

        {/* Header Right */}
        <div className="absolute top-10 right-12 z-50 text-right hidden md:block">
          <h3 className="font-black text-xl leading-none tracking-wider uppercase text-[#2C3E50]">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </h3>
          <p className="text-[#E67E22] text-xs font-bold tracking-[0.3em] uppercase">
            {currentTime.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
        </div>

        {/* --- DYNAMIC SLIDES --- */}
        <AnimatePresence mode="wait">
          {isSystemReady && (
            <>
              {page === 0 ? (
                <News
                  data={newsList[currentIndex]}
                  currentIndex={currentIndex}
                  totalCount={newsList.length}
                />
              ) : page === 1 && hasAwards ? (
                <motion.div
                  key={`award-slide-${page}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="h-screen w-full flex items-center justify-center z-20"
                >
                  <Award slideIndex={awardIndex} preFetchedData={awardsList} />
                </motion.div>
              ) : page === 2 && hasActiveEvents ? (
                <motion.div
                  key={`event-slide-${page}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="h-screen w-full flex items-center justify-center z-20"
                >
                  <Event preFetchedData={activeEventsList} slideIndex={eventIndex} />
                </motion.div>
              ) : page === 3 ? (
                <motion.div
                  key={`flex-slide-${page}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="h-screen w-full flex items-center justify-center z-20"
                >
                  <FlexProject />
                </motion.div>
              ) : SHOW_QUOTE_SUBMISSION_PAGE && page === 4 ? (
                <motion.div
                  key={`quote-sub-slide-${page}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="h-screen w-full flex items-center justify-center z-20"
                >
                  <QuoteSubmission />
                </motion.div>
              ) : SHOW_INTERNSHIP_PAGE && page === 5 ? (
                <motion.div
                  key={`opor-slide-${page}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-screen w-full flex items-center justify-center z-20"
                >
                  <Opor />
                </motion.div>
              ) : null}
            </>
          )}
        </AnimatePresence>
        
        {page !== 3 && page !== 4 && (
          <div className="absolute bottom-10 right-12 z-50 bg-[#F8F9FA] rounded-xl shadow-[-5px_5px_15px_rgba(163,177,198,0.5),5px_-5px_15px_rgba(255,255,255,1)] flex flex-col items-center overflow-hidden transition-transform origin-bottom-right w-32 border border-white/40">
            <p className="font-bold text-[#2C3E50] uppercase tracking-tight text-[13px] py-1.5 w-full text-center">Give Feedback!</p>
            <img src="/feedback.png" alt="Feedback QR Code" className="w-full p-2 h-auto object-contain bg-white" />
          </div>
        )}

        {/* BOTTOM-LEFT FALLBACK MODE INDICATOR (Subtle 8px Green Dot, Low Opacity, No Text) */}
        {isFallbackMode && (
          <div className="absolute bottom-3 left-3 z-50 pointer-events-none">
            <div className="w-2 h-2 rounded-full bg-emerald-500 opacity-40 shadow-sm" />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;