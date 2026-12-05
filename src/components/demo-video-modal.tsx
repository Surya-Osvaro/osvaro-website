'use client';

import { useEffect, useState } from 'react';
import { Play, X } from '@phosphor-icons/react';

interface DemoVideoModalProps {
  open: boolean;
  onClose: () => void;
}

export function DemoVideoModal({ open, onClose }: DemoVideoModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1217]/80 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Case Readiness Engine 60-second product demo"
    >
      <div
        className="relative w-full max-w-5xl rounded-2xl bg-[#FAF8F4] border border-[#D4CEBC] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E0D6C4] bg-[#F5F0E8]">
          <div className="flex items-center gap-2.5">
            <span className="size-2 rounded-full bg-[#6B7F4E]" />
            <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A] tracking-tight">
              Case Readiness Engine — 60s Product Demo
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo video"
            className="inline-flex size-8 items-center justify-center rounded-full border border-[#D4CEBC] bg-[#FAF8F4] text-[#1A1A1A] hover:bg-[#EDE5D8] transition-colors"
          >
            <X className="size-4" weight="bold" />
          </button>
        </div>

        <div className="aspect-video w-full bg-[#1A1A1A]">
          <video
            src="/videos/osvaro-cre-demo.mp4"
            controls
            autoPlay
            playsInline
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}

interface SeeDemoButtonProps {
  variant?: 'hero' | 'inline';
  label?: string;
}

export function SeeDemoButton({
  variant = 'hero',
  label = 'See the 60s Demo',
}: SeeDemoButtonProps) {
  const [open, setOpen] = useState(false);

  const buttonClass =
    variant === 'hero'
      ? 'inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 backdrop-blur-md px-6 text-sm font-semibold text-[#FAF8F4] transition-all cursor-pointer'
      : 'inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#D4CEBC] bg-[#FAF8F4] hover:bg-[#EDE5D8] px-5 text-xs sm:text-sm font-semibold text-[#1A1A1A] transition-colors cursor-pointer';

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={buttonClass}>
        <Play className="size-4" weight="fill" />
        {label}
      </button>
      <DemoVideoModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
