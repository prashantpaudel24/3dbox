import React, { useState } from 'react'
import './App.css'

// TypeScript declarations for the custom Google <model-viewer> element
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & {
        src?: string;
        alt?: string;
        'auto-rotate'?: boolean | string;
        'camera-controls'?: boolean | string;
        'shadow-intensity'?: string;
        'shadow-softness'?: string;
        'exposure'?: string;
        'interaction-prompt'?: string;
        'camera-orbit'?: string;
        'loading'?: string;
        style?: React.CSSProperties;
      }, HTMLElement>;
    }
  }
}

// React 19 module declaration to prevent JSX element errors
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & {
        src?: string;
        alt?: string;
        'auto-rotate'?: boolean | string;
        'camera-controls'?: boolean | string;
        'shadow-intensity'?: string;
        'shadow-softness'?: string;
        'exposure'?: string;
        'interaction-prompt'?: string;
        'camera-orbit'?: string;
        'loading'?: string;
        style?: React.CSSProperties;
      }, HTMLElement>;
    }
  }
}

function App() {
  // 'kraft' represents the boxcolor texture model (box2.glb)
  // 'white' represents the white model (box1.glb)
  const [selectedColor, setSelectedColor] = useState<'kraft' | 'white'>('white')

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">

      {/* Centerpiece Card mimicking the mockup design */}
      <div className="w-full max-w-[420px] bg-white rounded-[32px] border border-slate-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.06)] p-6 md:p-7 flex flex-col transition-all duration-300 hover:shadow-[0_30px_70px_rgba(0,0,0,0.09)]">

        {/* Aspect Square Viewport Container */}
        <div className="relative aspect-square w-full bg-slate-50 border border-slate-200/60 rounded-2xl overflow-hidden mb-6 flex items-center justify-center">

          {/* 3D Symbol Overlays exactly as top-left of image */}
          <div className="absolute top-4 left-4 z-10 flex flex-col items-center select-none pointer-events-none opacity-80 bg-white/95 backdrop-blur-xs p-2 rounded-xl shadow-xs border border-slate-100">
            <span className="text-[10px] font-bold tracking-wider text-slate-600 uppercase leading-none">3D</span>
            <svg className="w-6 h-3 text-slate-600 mt-1" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M3 8a9 9 0 0 1 18 0" strokeLinecap="round" />
              <path d="M19 5l3 3-3 3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Real-time 3D rendering with Google <model-viewer> */}
          <model-viewer
            src={selectedColor === 'white' ? '/box1.glb' : '/box2.glb'}
            alt="Mailer Box 3D Customizer"
            camera-controls
            shadow-intensity="1.5"
            shadow-softness="0.75"
            exposure="1.0"
            interaction-prompt="none"
            loading="eager"
            style={{ width: '100%', height: '100%', outline: 'none' }}
          ></model-viewer>
        </div>

        {/* Title corresponding to mock-up text */}
        <h3 className="text-xl md:text-2xl font-bold text-slate-800 leading-tight mb-5 select-text tracking-tight">
          Box
        </h3>

        {/* Selection circles layout - identical to the image picker */}
        <div className="flex items-center gap-3">
          {/* White option */}
          <button
            onClick={() => setSelectedColor('white')}
            aria-label="Select White Matte Material"
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${selectedColor === 'white'
                ? 'border-2 border-slate-700 scale-110 shadow-xs'
                : 'border-2 border-transparent hover:border-slate-300 hover:scale-105'
              }`}
          >
            <div
              className="w-7 h-7 rounded-full shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.9),0_1.5px_3px_rgba(0,0,0,0.15)] border border-slate-300 select-none pointer-events-none"
              style={{
                background: 'radial-gradient(circle at 35% 35%, #ffffff 0%, #f4f4f5 55%, #e4e4e7 100%)'
              }}
            />
          </button>

          {/* Kraft/cardboard option */}
          <button
            onClick={() => setSelectedColor('kraft')}
            aria-label="Select Kraft Cardboard Material"
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${selectedColor === 'kraft'
                ? 'border-2 border-slate-700 scale-110 shadow-xs'
                : 'border-2 border-transparent hover:border-slate-300 hover:scale-105'
              }`}
          >
            <div
              className="w-7 h-7 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.15)] border border-black/10 select-none pointer-events-none"
              style={{
                backgroundImage: "url('/boxcolor.jpeg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            />
          </button>
        </div>
      </div>

    </div>
  )
}

export default App
