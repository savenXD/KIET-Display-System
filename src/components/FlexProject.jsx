import React from 'react';

const FlexProject = () => {
  const features = [
    { 
      label: "Get Traction", 
      icon: (
        <svg className="w-4 h-4 text-[#E67E22]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ) 
    },
    { 
      label: "Build in Public", 
      icon: (
        <svg className="w-4 h-4 text-[#E67E22]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ) 
    },
    { 
      label: "Get Users", 
      icon: (
        <svg className="w-4 h-4 text-[#E67E22]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ) 
    },
    { 
      label: "Campus Recognition", 
      icon: (
        <svg className="w-4 h-4 text-[#E67E22]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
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
              Get Your Vibe-Coded Projects Displayed Here
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl lg:text-6xl xl:text-7xl font-black leading-[1.05] tracking-tight text-[#2C3E50]">
            <span className="whitespace-nowrap">Vibe Coded a Project?</span><br />
            <span className="bg-gradient-to-r from-[#E67E22] via-[#F39C12] to-[#D35400] bg-clip-text text-transparent decoration-4 underline decoration-[#E67E22]/20 underline-offset-8 inline-block mt-1">
              Let Us Embrace It.
            </span>
          </h1>

          {/* Subhead */}
          <div className="relative pl-6 border-l-4 border-[#E67E22]">
            <p className="text-lg xl:text-xl text-[#2C3E50]/80 font-medium leading-relaxed max-w-3xl">
              We encourage you to apply even if your project is basic or a work-in-progress. Whether it's a 2 AM hack or your first weekend side hustle, this is where it gets seen.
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
              <img 
                src="/apply.png" 
                alt="Scan to submit your project"
                className="w-28 h-28 xl:w-36 xl:h-36 object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#E67E22] mb-1.5">
                Scan To Submit
              </p>
              <h3 className="text-xl xl:text-2xl font-bold text-[#2C3E50] leading-tight mb-1.5">
                Get a Chance to Be Displayed!
              </h3>
              <p className="text-xs xl:text-sm text-gray-500 font-medium leading-relaxed">
                Scan the QR code to submit your project and get featured live across campus displays.
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: DIRECT 1:1 IMAGE FOR PANDA.PNG (35%) */}
        <div className="w-[35%] flex justify-center items-center">
          <div className="relative w-full max-w-[420px] aspect-square rounded-[2.5rem] bg-white border-4 border-white shadow-2xl overflow-hidden group ring-8 ring-gray-100 flex items-center justify-center p-3">
            <img 
              src="/panda.png" 
              alt="Apply Now - Submit Your Project"
              className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default FlexProject;
