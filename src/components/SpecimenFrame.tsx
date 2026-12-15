import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export interface SpecimenProps {
  onAction: (id: string) => void;
}

interface SpecimenFrameProps {
  index: string;
  title: string;
  behaviorNote: string;
  fireCount: number;
  lastFiredAt: number;
  children: React.ReactNode;
}

export function SpecimenFrame({
  index,
  title,
  behaviorNote,
  fireCount,
  lastFiredAt,
  children,
}: SpecimenFrameProps) {
  const [justFired, setJustFired] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (lastFiredAt === 0) return;
    setJustFired(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setJustFired(false), 1200);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [lastFiredAt]);

  return (
    <div className="group flex flex-col items-center justify-between py-10 px-5">
      <div className="flex min-h-[88px] w-full items-center justify-center">
        {children}
      </div>

      <div className="mt-6 flex flex-col items-center gap-1 text-center">
        <div className="flex items-center gap-2 text-[13px] font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
          <span className="font-mono-tabular text-[11px] text-zinc-400 dark:text-zinc-500">
            {index}
          </span>
          <span>{title}</span>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
          <span>{behaviorNote}</span>
          <span aria-hidden="true">·</span>
          <span className="relative inline-flex items-center font-mono-tabular">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={fireCount}
                initial={{ y: -6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 6, opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className={
                  justFired
                    ? 'font-medium text-emerald-600 dark:text-emerald-400'
                    : 'text-zinc-400 dark:text-zinc-500'
                }
              >
                {fireCount === 0 ? 'Idle' : `Fired ${fireCount}×`}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>
      </div>
    </div>
  );
}
