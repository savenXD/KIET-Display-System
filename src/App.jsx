import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion as Motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import Award from './components/Award';
import News from './components/News';
import { readCachedAwards, saveCachedAwards, selectAwards } from './data/awards';
import { HARDCODED_FALLBACK_NEWS } from './data/hardcodedNews';
import { NoiseOverlay, BackgroundSVG } from './components/BackgroundElements';

const AWARDS_URL = 'https://api.krishnaaggarwal.com/kietdata/filter?year=1';
const SLIDE_DURATION = 10_000;
const AWARDS_REFRESH_DELAY = 60_000;

const WallOfFameFallback = ({ isLoading }) => (
  <main className="relative z-10 flex min-h-screen items-center justify-center px-6 pb-28 pt-32 text-center">
    <div className="w-full max-w-2xl rounded-3xl border border-gray-200 bg-white px-8 py-12 shadow-xl">
      <Trophy aria-hidden="true" className="mx-auto mb-6 h-14 w-14 text-[#E67E22]" />
      <h1 className="mb-4 text-5xl font-extrabold tracking-tight md:text-6xl">
        Wall of <span className="text-[#E67E22]">Fame</span>
      </h1>
      <p role="status" className="text-lg font-medium text-[#2C3E50]/75">
        {isLoading ? 'Loading student achievements…' : 'Student achievements will appear here when records are available.'}
      </p>
    </div>
  </main>
);

const App = () => {
  const [awards, setAwards] = useState(readCachedAwards);
  const [feedStatus, setFeedStatus] = useState('loading');
  const [slideIndex, setSlideIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(() => new Date());
  const awardSlideCount = Math.max(awards.length, 1);
  const newsSlideCount = feedStatus === 'offline' ? HARDCODED_FALLBACK_NEWS.length : 0;
  const slides = [];

  for (let index = 0; index < Math.max(awardSlideCount, newsSlideCount); index++) {
    if (index < awardSlideCount) slides.push({ awardIndex: index });
    if (index < newsSlideCount) slides.push({ newsIndex: index });
  }

  const slideCount = slides.length;
  const displayedSlide = slideIndex % slideCount;
  const { awardIndex, newsIndex } = slides[displayedSlide];
  const showingNews = newsIndex !== undefined;

  useEffect(() => {
    const controller = new AbortController();
    let refreshTimer;

    const loadAwards = async () => {
      let availableAwards = [];

      try {
        const response = await axios.get(AWARDS_URL, { signal: controller.signal, timeout: 8_000 });
        availableAwards = selectAwards(response.data);
      } catch {
        // The built-in screen stays visible while the feed is unavailable.
      }

      if (controller.signal.aborted) return;
      if (availableAwards.length > 0) {
        setAwards(availableAwards);
        saveCachedAwards(availableAwards);
        setFeedStatus('online');
      } else {
        setFeedStatus('offline');
      }
      refreshTimer = window.setTimeout(loadAwards, AWARDS_REFRESH_DELAY);
    };

    loadAwards();
    return () => {
      controller.abort();
      window.clearTimeout(refreshTimer);
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(new Date()), 1_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (slideCount < 2) return;

    const advance = () => setSlideIndex((index) => (index + 1) % slideCount);
    const timer = window.setTimeout(advance, SLIDE_DURATION);

    const handleKeyDown = (event) => {
      switch (event.key.toLowerCase()) {
        case 'n':
        case 'arrowright':
          event.preventDefault();
          advance();
          break;
        case 'p':
        case 'arrowleft':
          event.preventDefault();
          setSlideIndex((index) => (index + slideCount - 1) % slideCount);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [slideCount, displayedSlide]);

  return (
    <div className="h-screen w-full overflow-y-auto overflow-x-hidden bg-[#F8F9FA] font-sans text-[#2C3E50]">
      <div className="relative min-h-full">
        <BackgroundSVG />
        <NoiseOverlay />

        {slideCount > 1 && (
          <div className="absolute left-0 top-0 z-50 h-1.5 w-full bg-[#2C3E50]/5">
            <Motion.div
              key={displayedSlide}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: SLIDE_DURATION / 1_000, ease: 'linear' }}
              className="h-full bg-gradient-to-r from-[#E67E22] to-[#F39C12] shadow-[0_0_15px_rgba(230,126,34,0.6)]"
            />
          </div>
        )}

        <div className="absolute left-4 top-8 z-50 sm:left-12">
          <img
            src="/kiet-university-logo.png"
            alt="KIET Deemed to be University"
            width={1920}
            height={864}
            className="h-auto w-36 sm:w-44 xl:w-52"
          />
        </div>

        <div className="absolute right-12 top-10 z-50 hidden text-right md:block">
          <p className="font-black text-xl leading-none tracking-wider uppercase">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
          {!showingNews && (
            <p className="text-[#E67E22] text-xs font-bold tracking-[0.3em] uppercase">
              {currentTime.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          )}
        </div>

        {showingNews ? (
          <News
            data={HARDCODED_FALLBACK_NEWS[newsIndex]}
            isIllustration
            currentIndex={newsIndex}
            totalCount={newsSlideCount}
          />
        ) : awards.length > 0 ? (
          <Award slideIndex={awardIndex} preFetchedData={awards} />
        ) : (
          <WallOfFameFallback isLoading={feedStatus === 'loading'} />
        )}

        <div className="absolute bottom-10 right-12 z-50 bg-[#F8F9FA] rounded-xl shadow-[-5px_5px_15px_rgba(163,177,198,0.5),5px_-5px_15px_rgba(255,255,255,1)] flex flex-col items-center overflow-hidden w-32 border border-white/40">
          <p className="font-bold uppercase tracking-tight text-[13px] py-1.5 w-full text-center">Give Feedback!</p>
          <img src="/feedback.png" alt="Feedback QR Code" className="w-full p-2 h-auto object-contain bg-white" />
        </div>
      </div>
    </div>
  );
};

export default App;
