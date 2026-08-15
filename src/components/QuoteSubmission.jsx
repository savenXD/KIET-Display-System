import React, { useState } from 'react';

const QuoteSubmission = () => {
  const [imgError, setImgError] = useState(false);
  const [qrError, setQrError] = useState(false);

  // Form link / Quote Submission QR code fallback link
  const quoteFormLink = "https://www.kiet.edu"; 

  const features = [
    { 
      label: "Dev Humor & Memes", 
      icon: (
        <svg className="w-4 h-4 text-[#E67E22]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ) 
    },
    { 
      label: "Daily Motivation", 
      icon: (
        <svg className="w-4 h-4 text-[#E67E22]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ) 
    },
    { 
      label: "Mindset & Wisdom", 
      icon: (
        <svg className="w-4 h-4 text-[#E67E22]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ) 
    },
    { 
      label: "Campus Recognition", 
      icon: (
        <svg className="w-4 h-4 text-[#E67E22]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ) 
    }
  ];

  return (
    <div className="relative h-screen w-full bg-[#F8F9FA] text-[#2C3E50] overflow-hidden flex items-center justify-center">
      {/* DOTTED BACKGROUND PATTERN */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.3] z-0"
        style={{
          backgroundImage: 'radial-gradient(circle, #94a3b8 2px, transparent 2px)',
          backgroundSize: '30px 30px'
        }}
      />

      <div className="relative z-10 w-full max-w-[1400px] px-12 xl:px-16 flex items-center justify-between gap-10 pt-16">
        
        {/* LEFT COLUMN: COPY & CTA (65%) */}
        <div className="w-[65%] flex flex-col justify-center gap-5">
          
          {/* Tag Pill */}
          <div>
            <span className="px-4 py-1.5 bg-[#E67E22]/10 border border-[#E67E22]/30 text-[#d35400] text-xs font-black uppercase tracking-[0.2em] rounded-full shadow-sm inline-block">
              Campus Voice • Daily Inspiration
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl lg:text-6xl xl:text-7xl font-black leading-[1.05] tracking-tight text-[#2C3E50]">
            <span className="whitespace-nowrap">Got a Banger Quote?</span><br />
            <span className="bg-gradient-to-r from-[#E67E22] via-[#F39C12] to-[#D35400] bg-clip-text text-transparent decoration-4 underline decoration-[#E67E22]/20 underline-offset-8 inline-block mt-1">
              Drop It Right Here.
            </span>
          </h1>

          {/* Subhead */}
          <div className="relative pl-6 border-l-4 border-[#E67E22]">
            <p className="text-lg xl:text-xl text-[#2C3E50]/80 font-medium leading-relaxed max-w-3xl">
              Whether it's late-night dev humor, timeless wisdom, or a line that hits hard—share your favorite quote and inspire thousands across campus every morning!
            </p>
          </div>

          {/* SVG Feature Pills */}
          <div className="flex flex-wrap items-center gap-2.5 mt-1">
            {features.map((feat, idx) => (
              <span 
                key={idx}
                className="px-3.5 py-2 bg-white text-[#2C3E50] text-[11px] xl:text-xs font-extrabold uppercase tracking-wider rounded-xl border border-gray-200 shadow-sm flex items-center gap-2 shrink-0"
              >
                {feat.icon}
                <span>{feat.label}</span>
              </span>
            ))}
          </div>

          {/* CTA & QR Block */}
          <div className="mt-2 flex items-center gap-6 bg-white p-5 xl:p-6 rounded-3xl border border-gray-200 shadow-xl max-w-2xl">
            <div className="bg-white p-2.5 rounded-2xl border border-gray-100 shadow-sm shrink-0">
              {!qrError ? (
                <img 
                  src="/bear_qr.png" 
                  alt="Scan to submit your quote"
                  onError={() => setQrError(true)}
                  className="w-28 h-28 xl:w-36 xl:h-36 object-contain"
                />
              ) : (
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(quoteFormLink)}&color=2C3E50`}
                  alt="Scan to submit your quote"
                  className="w-28 h-28 xl:w-36 xl:h-36 object-contain"
                />
              )}
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#E67E22] mb-1.5">
                Scan To Submit
              </p>
              <h3 className="text-xl xl:text-2xl font-bold text-[#2C3E50] leading-tight mb-1.5">
                Got a Line Worth Sharing?
              </h3>
              <p className="text-xs xl:text-sm text-gray-500 font-medium leading-relaxed">
                Scan the QR code to submit your quote and get featured live as tomorrow's Quote of the Day!
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: 1:1 IMAGE SLOT FOR BEAR.PNG (35%) */}
        <div className="w-[35%] flex justify-center items-center">
          <div className="relative w-full max-w-[420px] aspect-square rounded-[2.5rem] bg-white border-4 border-white shadow-2xl overflow-hidden group ring-8 ring-gray-100 flex items-center justify-center p-3">
            {!imgError ? (
              <img 
                src="/bear.png" 
                alt="Submit Your Quote"
                onError={() => setImgError(true)}
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#2C3E50] to-[#1a252f] rounded-2xl flex flex-col items-center justify-center p-8 text-center text-white relative overflow-hidden">
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#E67E22]/20 rounded-full blur-2xl" />
                <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mb-4 border border-white/20 shadow-inner">
                  <span className="text-4xl">🐻</span>
                </div>
                <h3 className="text-2xl font-black tracking-tight mb-2">Quote of the Day</h3>
                <p className="text-xs text-gray-300 font-medium max-w-xs">
                  Place <code className="bg-white/20 px-1.5 py-0.5 rounded text-amber-300">bear.png</code> in the public folder to display custom graphics.
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default QuoteSubmission;
