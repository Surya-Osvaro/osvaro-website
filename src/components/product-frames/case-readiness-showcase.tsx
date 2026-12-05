'use client';

import { useState } from 'react';
import { Play } from '@phosphor-icons/react';
import { ProductSlideshow } from './product-slideshow';

interface CaseReadinessShowcaseProps {
  slideFrames: React.ReactNode[];
  slideLabels: string[];
}

export function CaseReadinessShowcase({
  slideFrames,
  slideLabels,
}: CaseReadinessShowcaseProps) {
  const [mode, setMode] = useState<'video' | 'frames'>('video');

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex rounded-full bg-[#EDE5D8] p-1 border border-[#D4CEBC]">
          <button
            type="button"
            onClick={() => setMode('video')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'video'
                ? 'bg-[#1A1A1A] text-[#FAF8F4]'
                : 'text-[#555555] hover:text-[#1A1A1A]'
            }`}
          >
            <Play className="size-3.5" weight="fill" />
            60s Product Demo
          </button>
          <button
            type="button"
            onClick={() => setMode('frames')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'frames'
                ? 'bg-[#1A1A1A] text-[#FAF8F4]'
                : 'text-[#555555] hover:text-[#1A1A1A]'
            }`}
          >
            Interactive Frames
          </button>
        </div>
      </div>

      {mode === 'video' ? (
        <div className="w-full rounded-2xl overflow-hidden border border-[#D4CEBC] bg-[#FAF8F4] shadow-xl">
          <div className="aspect-video w-full bg-[#1A1A1A]">
            <video
              src="/videos/osvaro-cre-demo.mp4"
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="px-5 py-3 bg-[#F5F0E8] border-t border-[#E0D6C4] flex items-center justify-between text-xs text-[#6B6B6B]">
            <span>Skilled Worker Matter → Client Portal → CASCOT Check → Caseworker Brief</span>
            <span className="font-mono text-[#566840] font-medium">01:00</span>
          </div>
        </div>
      ) : (
        <ProductSlideshow
          frames={slideFrames}
          labels={slideLabels}
          interval={3000}
        />
      )}
    </div>
  );
}
