import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  ChevronRight,
  Download,
  Fingerprint,
  Heart,
  Radio,
  Sparkles,
  PenTool,
  Zap,
} from 'lucide-react';
import type { SpecimenProps } from './SpecimenFrame';

/* -------------------------------------------------------------------------- */
/* 11. Orbiting Conic Border Beam                                             */
/* -------------------------------------------------------------------------- */
export function Btn11OrbitBeam({ onAction }: SpecimenProps) {
  const [hovered, setHovered] = useState(false);
  const [bursting, setBursting] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    setBursting(true);
    onAction('11');
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setBursting(false), 850);
  };

  return (
    <motion.button
      type="button"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={handleClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full p-[1.5px] whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
    >
      {/* Base subtle ring */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-zinc-200 dark:bg-zinc-800"
      />

      {/* Rotating conic beam */}
      <span
        aria-hidden="true"
        className={`absolute inset-[-120%] transition-opacity duration-300 ${
          hovered || bursting ? 'opacity-100' : 'opacity-25'
        } ${bursting ? 'animate-orbit-fast' : 'animate-orbit-slow'}`}
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg 270deg, #6366f1 320deg, #06b6d4 350deg, transparent 360deg)',
        }}
      />

      {/* Inner surface */}
      <span className="relative z-10 flex h-full items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-zinc-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100">
        <Zap
          className={`h-4 w-4 transition-transform duration-300 ${
            bursting
              ? 'scale-125 text-indigo-500'
              : hovered
                ? 'rotate-12 text-indigo-500'
                : 'text-zinc-500 dark:text-zinc-400'
          }`}
        />
        <span>{bursting ? 'Token Issued' : 'Generate Key'}</span>
      </span>
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* 12. Rolling Slot Text Flip                                                 */
/* -------------------------------------------------------------------------- */
export function Btn12SlotRollText({ onAction }: SpecimenProps) {
  const [hovered, setHovered] = useState(false);
  const [booked, setBooked] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    if (booked) return;
    setBooked(true);
    onAction('12');
    timerRef.current = window.setTimeout(() => setBooked(false), 1200);
  };

  return (
    <motion.button
      type="button"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={handleClick}
      whileTap={{ scale: 0.96 }}
      className={`relative flex h-12 w-44 items-center justify-center overflow-hidden rounded-full border px-6 text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950 transition-colors duration-200 ${
        booked
          ? 'border-emerald-600 bg-emerald-600 text-white'
          : 'border-zinc-900 bg-zinc-900 text-white hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white'
      }`}
    >
      <div className="relative h-5 w-full overflow-hidden">
        <motion.div
          animate={{
            y: booked ? -40 : hovered ? -20 : 0,
          }}
          transition={{ type: 'spring', stiffness: 460, damping: 32 }}
          className="flex flex-col items-center"
        >
          <span className="flex h-5 items-center justify-center">
            Reserve Seat
          </span>
          <span className="flex h-5 items-center justify-center gap-1">
            <span>Confirm Now</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
          <span className="flex h-5 items-center justify-center gap-1">
            <Check className="h-3.5 w-3.5" />
            <span>Reserved</span>
          </span>
        </motion.div>
      </div>
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* 13. Progress Bar Morph (Post-click stall)                                  */
/* -------------------------------------------------------------------------- */
export function Btn13ProgressMorph({ onAction }: SpecimenProps) {
  const [phase, setPhase] = useState<'idle' | 'downloading' | 'done'>('idle');
  const [percent, setPercent] = useState(0);
  const rafRef = useRef<number | null>(null);
  const resetRef = useRef<number | null>(null);
  const DURATION = 1250;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (resetRef.current) window.clearTimeout(resetRef.current);
    };
  }, []);

  const handleClick = () => {
    if (phase !== 'idle') return;
    setPhase('downloading');
    setPercent(0);
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      // Smooth ease-in-out curve
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setPercent(Math.round(eased * 100));

      if (t >= 1) {
        setPhase('done');
        onAction('13');
        resetRef.current = window.setTimeout(() => {
          setPhase('idle');
          setPercent(0);
        }, 1500);
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      animate={{
        height: phase === 'downloading' ? 28 : 48,
        width: phase === 'downloading' ? 196 : 180,
      }}
      whileHover={phase === 'idle' ? { y: -2 } : undefined}
      whileTap={phase === 'idle' ? { scale: 0.97 } : undefined}
      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
      className={`relative flex items-center justify-center overflow-hidden rounded-full border text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors duration-200 ${
        phase === 'done'
          ? 'border-emerald-600 bg-emerald-600 text-white'
          : phase === 'downloading'
            ? 'border-zinc-200 bg-zinc-100 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100'
            : 'border-zinc-200 bg-white text-zinc-900 shadow-sm hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700'
      }`}
    >
      {phase === 'idle' && (
        <span className="flex items-center gap-2 px-5">
          <Download className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          <span>Download Pack</span>
        </span>
      )}

      {phase === 'downloading' && (
        <>
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 bg-sky-500 transition-none"
            style={{ width: `${percent}%` }}
          />
          <span className="font-mono-tabular relative z-10 text-[11px] font-semibold text-zinc-900 dark:text-white mix-blend-normal">
            {percent}%
          </span>
        </>
      )}

      {phase === 'done' && (
        <motion.span
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-1.5 px-5"
        >
          <Check className="h-4 w-4" />
          <span>Saved</span>
        </motion.span>
      )}
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* 14. Particle Burst Celebrate                                               */
/* -------------------------------------------------------------------------- */
const SPARK_ANGLES = Array.from({ length: 12 }, (_, i) => i * 30);

export function Btn14ParticleBurst({ onAction }: SpecimenProps) {
  const [liked, setLiked] = useState(false);
  const [burstId, setBurstId] = useState(0);

  const handleClick = () => {
    const next = !liked;
    setLiked(next);
    if (next) {
      setBurstId((id) => id + 1);
    }
    onAction('14');
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      {/* Radial particles */}
      <AnimatePresence>
        {burstId > 0 && (
          <div
            key={burstId}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            {SPARK_ANGLES.map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const dist = idx % 2 === 0 ? 46 : 36;
              const tx = Math.cos(rad) * dist;
              const ty = Math.sin(rad) * dist;
              const colors = [
                'bg-rose-500',
                'bg-amber-400',
                'bg-pink-500',
                'bg-orange-400',
              ];
              return (
                <motion.span
                  key={deg}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{
                    x: tx,
                    y: ty + 6,
                    scale: 0,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.62,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`absolute h-1.5 w-1.5 rounded-full ${colors[idx % colors.length]}`}
                />
              );
            })}
          </div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={handleClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.88 }}
        animate={
          liked
            ? { scale: [1, 0.9, 1.1, 1] }
            : { scale: 1 }
        }
        transition={{ duration: 0.32 }}
        className={`relative z-10 flex h-12 items-center gap-2 rounded-full border px-6 text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors duration-200 ${
          liked
            ? 'border-rose-500/30 bg-rose-500/10 text-rose-600 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-400'
            : 'border-zinc-200 bg-white text-zinc-800 hover:border-rose-200 hover:text-rose-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-rose-900 dark:hover:text-rose-400'
        }`}
      >
        <motion.span
          animate={liked ? { scale: [1, 1.4, 1] } : { scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              liked ? 'fill-rose-500 text-rose-500' : ''
            }`}
          />
        </motion.span>
        <span>{liked ? 'Favorited' : 'Favorite'}</span>
      </motion.button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 15. Rubbery Squash & Stretch Jelly                                         */
/* -------------------------------------------------------------------------- */
export function Btn15JellySquish({ onAction }: SpecimenProps) {
  const [bounceKey, setBounceKey] = useState(0);

  const handleClick = () => {
    setBounceKey((k) => k + 1);
    onAction('15');
  };

  return (
    <motion.button
      key={bounceKey}
      type="button"
      onClick={handleClick}
      whileHover={{ scaleX: 1.07, scaleY: 0.94 }}
      whileTap={{ scaleX: 1.16, scaleY: 0.84 }}
      animate={
        bounceKey > 0
          ? {
              scaleX: [1, 1.2, 0.88, 1.08, 0.96, 1.02, 1],
              scaleY: [1, 0.82, 1.14, 0.93, 1.04, 0.99, 1],
            }
          : undefined
      }
      transition={{ duration: 0.62, ease: 'easeOut' }}
      className="group relative flex h-12 items-center gap-2 overflow-hidden rounded-2xl bg-violet-600 px-7 text-sm font-semibold text-white shadow-md shadow-violet-600/20 hover:bg-violet-500 whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
    >
      {/* Specular highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-1 h-1/3 rounded-full bg-white/20 transition-opacity duration-200 group-hover:opacity-35"
      />
      <Sparkles className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
      <span className="relative z-10">Elastic Bounce</span>
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* 16. Expandable Split Action Drawer                                         */
/* -------------------------------------------------------------------------- */
export function Btn16DrawerUnfold({ onAction }: SpecimenProps) {
  const [hovered, setHovered] = useState(false);
  const [shootKey, setShootKey] = useState(0);

  const handleClick = () => {
    setShootKey((k) => k + 1);
    onAction('16');
  };

  return (
    <motion.button
      type="button"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={handleClick}
      whileTap={{ scale: 0.96 }}
      className="relative flex h-12 items-center overflow-hidden rounded-xl border border-zinc-200 bg-white text-sm font-medium text-zinc-900 shadow-sm whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
    >
      <span className="px-5">Continue Step</span>

      <motion.span
        initial={false}
        animate={{
          width: hovered ? 44 : 0,
          opacity: hovered ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
        className="flex h-full items-center justify-center overflow-hidden border-l border-zinc-200 bg-zinc-900 text-white dark:border-zinc-700 dark:bg-zinc-100 dark:text-zinc-950"
      >
        <motion.span
          key={shootKey}
          animate={
            shootKey > 0
              ? { x: [0, 14, -14, 0], opacity: [1, 0, 0, 1] }
              : { x: 0, opacity: 1 }
          }
          transition={{ duration: 0.36 }}
        >
          <ChevronRight className="h-4 w-4 shrink-0" />
        </motion.span>
      </motion.span>
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* 17. Biometric Fingerprint Scan (Post-click stall)                          */
/* -------------------------------------------------------------------------- */
export function Btn17BiometricScan({ onAction }: SpecimenProps) {
  const [phase, setPhase] = useState<'idle' | 'scanning' | 'verified'>('idle');
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => timers.current.forEach((t) => window.clearTimeout(t));
  }, []);

  const handleClick = () => {
    if (phase !== 'idle') return;
    setPhase('scanning');

    const t1 = window.setTimeout(() => {
      setPhase('verified');
      onAction('17');
      const t2 = window.setTimeout(() => {
        setPhase('idle');
      }, 1450);
      timers.current.push(t2);
    }, 1150);

    timers.current.push(t1);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={phase === 'idle' ? { y: -2 } : undefined}
      whileTap={phase === 'idle' ? { scale: 0.96 } : undefined}
      className={`group relative flex h-12 w-48 items-center justify-center gap-2.5 overflow-hidden rounded-xl border px-5 text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors duration-200 ${
        phase === 'verified'
          ? 'border-emerald-600 bg-emerald-600 text-white'
          : phase === 'scanning'
            ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/40 dark:bg-cyan-500/10 dark:text-cyan-300'
            : 'border-zinc-200 bg-white text-zinc-900 shadow-sm hover:border-cyan-400/60 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-cyan-500/50'
      }`}
    >
      {/* Sweeping laser line across entire button */}
      {phase === 'scanning' && (
        <motion.span
          aria-hidden="true"
          initial={{ y: -22 }}
          animate={{ y: [-22, 22, -22] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-x-0 h-[2px] bg-cyan-500 shadow-[0_0_10px_2px_rgba(6,182,212,0.7)]"
        />
      )}

      {phase === 'verified' ? (
        <motion.span
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-2"
        >
          <Check className="h-4 w-4" />
          <span>Identity Verified</span>
        </motion.span>
      ) : (
        <span className="flex items-center gap-2">
          <Fingerprint
            className={`h-4 w-4 transition-transform duration-300 ${
              phase === 'scanning'
                ? 'scale-110 text-cyan-500'
                : 'text-zinc-500 group-hover:scale-110 group-hover:text-cyan-500 dark:text-zinc-400'
            }`}
          />
          <span>{phase === 'scanning' ? 'Scanning…' : 'Verify Touch ID'}</span>
        </span>
      )}
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* 18. Origami Corner Peel                                                    */
/* -------------------------------------------------------------------------- */
export function Btn18CornerPeel({ onAction }: SpecimenProps) {
  const [hovered, setHovered] = useState(false);
  const [signed, setSigned] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    setSigned(true);
    onAction('18');
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setSigned(false), 1200);
  };

  return (
    <motion.button
      type="button"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={handleClick}
      whileTap={{ scale: 0.95 }}
      className="relative flex h-12 w-44 items-center justify-center overflow-hidden rounded-lg text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
    >
      {/* Underlying revealed corner accent */}
      <span
        aria-hidden="true"
        className="absolute right-0 top-0 h-6 w-6 bg-amber-400 dark:bg-amber-500"
      />

      {/* Main cardstock surface that clips at the peeled corner */}
      <motion.span
        animate={{
          clipPath:
            hovered && !signed
              ? 'polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%)'
              : 'polygon(0 0, 100% 0, 100% 0, 100% 100%, 0 100%)',
        }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className={`relative z-10 flex h-full w-full items-center justify-center gap-2 border px-5 transition-colors duration-200 ${
          signed
            ? 'border-emerald-600 bg-emerald-600 text-white'
            : 'border-zinc-200 bg-zinc-50 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100'
        }`}
      >
        {signed ? (
          <>
            <Check className="h-4 w-4" />
            <span>Signed</span>
          </>
        ) : (
          <>
            <PenTool className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
            <span>Sign Document</span>
          </>
        )}
      </motion.span>

      {/* Folded triangular flap */}
      <motion.span
        aria-hidden="true"
        animate={{
          width: hovered && !signed ? 18 : 0,
          height: hovered && !signed ? 18 : 0,
          opacity: hovered && !signed ? 1 : 0,
        }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        style={{
          background:
            'linear-gradient(225deg, transparent 50%, rgba(212,212,216,1) 50%)',
        }}
        className="pointer-events-none absolute right-0 top-0 z-20 shadow-[-2px_2px_4px_rgba(0,0,0,0.12)]"
      />
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* 19. Concentric Sonar Shockwave                                             */
/* -------------------------------------------------------------------------- */
export function Btn19SonarRipple({ onAction }: SpecimenProps) {
  const [pulseId, setPulseId] = useState(0);

  const handleClick = () => {
    setPulseId((p) => p + 1);
    onAction('19');
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      <AnimatePresence>
        {pulseId > 0 && (
          <div
            key={pulseId}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            {[0, 0.14, 0.28].map((delay, idx) => (
              <motion.span
                key={idx}
                initial={{ scale: 1, opacity: 0.55 }}
                animate={{ scale: 1.55, opacity: 0 }}
                transition={{
                  duration: 0.75,
                  delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute inset-0 rounded-full border border-teal-500 dark:border-teal-400"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={handleClick}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.94 }}
        className="group relative z-10 flex h-12 items-center gap-2 rounded-full border border-teal-600/30 bg-teal-600 px-6 text-sm font-medium text-white shadow-sm shadow-teal-600/20 hover:bg-teal-500 whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
      >
        <Radio className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
        <span>Emit Ping</span>
      </motion.button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 20. Shredder Purge (Post-click stall)                                      */
/* -------------------------------------------------------------------------- */
const SHRED_STRIPS = [0, 1, 2, 3, 4, 5];

export function Btn20ShredPurge({ onAction }: SpecimenProps) {
  const [hovered, setHovered] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'shredding' | 'purged'>('idle');
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => timers.current.forEach((t) => window.clearTimeout(t));
  }, []);

  const handleClick = () => {
    if (phase !== 'idle') return;
    setPhase('shredding');

    const t1 = window.setTimeout(() => {
      setPhase('purged');
      onAction('20');
      const t2 = window.setTimeout(() => {
        setPhase('idle');
      }, 1350);
      timers.current.push(t2);
    }, 950);

    timers.current.push(t1);
  };

  return (
    <motion.button
      type="button"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={handleClick}
      whileHover={phase === 'idle' ? { y: -1.5 } : undefined}
      whileTap={phase === 'idle' ? { scale: 0.96 } : undefined}
      className={`relative flex h-12 w-44 items-center justify-center overflow-hidden rounded-xl border px-5 text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors duration-200 ${
        phase === 'purged'
          ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
          : phase === 'shredding'
            ? 'border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400'
            : 'border-zinc-200 bg-white text-zinc-900 shadow-sm hover:border-rose-300 hover:text-rose-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-rose-900 dark:hover:text-rose-400'
      }`}
    >
      {phase === 'idle' && (
        <span className="flex items-center gap-2">
          {/* Custom SVG Trash Bin with animated hinged lid */}
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
            <motion.path
              d="M3 6h18M9 6V4h6v2"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{
                rotate: hovered ? -22 : 0,
                y: hovered ? -1.5 : 0,
              }}
              style={{ originX: '4px', originY: '6px' }}
              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
            />
            <path
              d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m5 5v6m4-6v6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Shred Cache</span>
        </span>
      )}

      {phase === 'shredding' && (
        <div className="relative flex h-full w-full items-center justify-center">
          {/* Shredder blade line */}
          <span
            aria-hidden="true"
            className="absolute inset-x-4 top-1/2 h-[1.5px] -translate-y-1/2 bg-rose-500/60"
          />
          <div className="flex gap-1.5">
            {SHRED_STRIPS.map((idx) => (
              <motion.span
                key={idx}
                initial={{ y: -18, opacity: 1, scaleY: 1 }}
                animate={{ y: 30, opacity: 0, scaleY: 1.4 }}
                transition={{
                  duration: 0.72,
                  delay: idx * 0.06,
                  ease: 'easeIn',
                }}
                className="h-6 w-2 rounded-xs bg-rose-500/80"
              />
            ))}
          </div>
        </div>
      )}

      {phase === 'purged' && (
        <motion.span
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-1.5"
        >
          <Check className="h-4 w-4" />
          <span>Purged</span>
        </motion.span>
      )}
    </motion.button>
  );
}
