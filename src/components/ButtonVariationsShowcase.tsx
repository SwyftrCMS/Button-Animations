import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  Lock,
  Mail,
  Moon,
  Send,
  ShieldAlert,
  Sparkles,
  Timer,
  Unlock,
  X,
  Zap,
} from 'lucide-react';
import { SpecimenFrame, type SpecimenProps } from './SpecimenFrame';

/* ========================================================================== */
/* GROUP 02 VARIATIONS — Hold to Confirm (3 unique designs)                   */
/* ========================================================================== */

/* 02A: Radial Ring Hold (Circular SVG progress halo + live percentage) */
function Var02ARadialHold({ onAction }: SpecimenProps) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const resetRef = useRef<number | null>(null);
  const DURATION = 1100;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (resetRef.current) window.clearTimeout(resetRef.current);
    };
  }, []);

  const stopHold = () => {
    setHolding(false);
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (!confirmed) setProgress(0);
  };

  const startHold = () => {
    if (confirmed || holding) return;
    setHolding(true);
    startRef.current = performance.now();

    const step = (now: number) => {
      if (!startRef.current) return;
      const next = Math.min(1, (now - startRef.current) / DURATION);
      setProgress(next);

      if (next >= 1) {
        setHolding(false);
        setConfirmed(true);
        onAction('02A');
        resetRef.current = window.setTimeout(() => {
          setConfirmed(false);
          setProgress(0);
        }, 1500);
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const radius = 14;
  const circumference = 2 * Math.PI * radius;

  return (
    <motion.button
      type="button"
      onPointerDown={startHold}
      onPointerUp={stopHold}
      onPointerLeave={stopHold}
      onPointerCancel={stopHold}
      onKeyDown={(e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          stopHold();
        }
      }}
      whileHover={!holding && !confirmed ? { y: -2 } : undefined}
      animate={{ scale: confirmed ? [1, 1.07, 1] : holding ? 0.96 : 1 }}
      transition={{ duration: 0.16 }}
      className={`relative flex h-12 items-center gap-3 rounded-full border pl-2.5 pr-5 text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors duration-200 ${
        confirmed
          ? 'border-emerald-600 bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
          : holding
            ? 'border-rose-500/60 bg-rose-500/10 text-rose-700 dark:text-rose-300'
            : 'border-zinc-200 bg-white text-zinc-900 shadow-xs hover:border-rose-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-rose-900'
      }`}
    >
      <span className="relative flex h-8 w-8 items-center justify-center">
        <svg className="h-8 w-8 -rotate-90" viewBox="0 0 36 36" fill="none">
          <circle
            cx="18"
            cy="18"
            r={radius}
            stroke="currentColor"
            strokeOpacity={0.18}
            strokeWidth="2.5"
          />
          <circle
            cx="18"
            cy="18"
            r={radius}
            stroke={confirmed ? '#ffffff' : '#e11d48'}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
          />
        </svg>
        <span className="font-mono-tabular absolute text-[9px] font-semibold">
          {confirmed ? (
            <Check className="h-3.5 w-3.5" />
          ) : holding ? (
            `${Math.round(progress * 100)}`
          ) : (
            <ShieldAlert className="h-3.5 w-3.5 text-rose-500" />
          )}
        </span>
      </span>

      <span>
        {confirmed
          ? 'Confirmed'
          : holding
            ? 'Charging Ring…'
            : 'Hold Radial Ring'}
      </span>
    </motion.button>
  );
}

/* 02B: Dual Curtain Clamp (Left & right fills converge at center seam) */
function Var02BDualClamp({ onAction }: SpecimenProps) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const resetRef = useRef<number | null>(null);
  const DURATION = 1050;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (resetRef.current) window.clearTimeout(resetRef.current);
    };
  }, []);

  const stopHold = () => {
    setHolding(false);
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (!confirmed) setProgress(0);
  };

  const startHold = () => {
    if (confirmed || holding) return;
    setHolding(true);
    startRef.current = performance.now();

    const step = (now: number) => {
      if (!startRef.current) return;
      const next = Math.min(1, (now - startRef.current) / DURATION);
      setProgress(next);

      if (next >= 1) {
        setHolding(false);
        setConfirmed(true);
        onAction('02B');
        resetRef.current = window.setTimeout(() => {
          setConfirmed(false);
          setProgress(0);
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
      onPointerDown={startHold}
      onPointerUp={stopHold}
      onPointerLeave={stopHold}
      onPointerCancel={stopHold}
      onKeyDown={(e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          stopHold();
        }
      }}
      whileHover={!holding && !confirmed ? { scale: 1.02 } : undefined}
      animate={{
        scale: confirmed ? [1, 1.06, 1] : holding ? 0.97 : 1,
      }}
      transition={{ duration: 0.15 }}
      className={`relative h-12 w-48 overflow-hidden rounded-xl border text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors ${
        confirmed
          ? 'border-amber-500 bg-amber-500 text-zinc-950 shadow-lg shadow-amber-500/25'
          : 'border-zinc-200 bg-zinc-50 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100'
      }`}
    >
      {/* Left & Right converging gates */}
      {!confirmed && (
        <>
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/2 origin-left bg-amber-500"
            style={{
              transform: `scaleX(${progress})`,
              transition: holding ? 'none' : 'transform 220ms ease-out',
            }}
          />
          <span
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-1/2 origin-right bg-amber-500"
            style={{
              transform: `scaleX(${progress})`,
              transition: holding ? 'none' : 'transform 220ms ease-out',
            }}
          />
        </>
      )}

      <span className="relative z-10 flex items-center justify-center gap-2 px-4">
        {confirmed ? (
          <>
            <Lock className="h-4 w-4" />
            <span>Clamped</span>
          </>
        ) : (
          <>
            <Unlock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <span>{holding ? 'Clamping…' : 'Hold Dual Clamp'}</span>
          </>
        )}
      </span>

      {!confirmed && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center gap-2 px-4 text-zinc-950"
          style={{
            clipPath: `polygon(0% 0%, ${progress * 50}% 0%, ${progress * 50}% 100%, 0% 100%, ${100 - progress * 50}% 100%, ${100 - progress * 50}% 0%, 100% 0%, 100% 100%, 0% 100%)`,
            opacity: progress > 0.04 ? 1 : 0,
          }}
        >
          <Lock className="h-4 w-4" />
          <span>{holding ? 'Clamping…' : 'Hold Dual Clamp'}</span>
        </span>
      )}
    </motion.button>
  );
}

/* 02C: Rising Liquid Gauge Hold (Bottom-up fill with wave crest) */
function Var02CRisingWaveHold({ onAction }: SpecimenProps) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const resetRef = useRef<number | null>(null);
  const DURATION = 1200;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (resetRef.current) window.clearTimeout(resetRef.current);
    };
  }, []);

  const stopHold = () => {
    setHolding(false);
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (!confirmed) setProgress(0);
  };

  const startHold = () => {
    if (confirmed || holding) return;
    setHolding(true);
    startRef.current = performance.now();

    const step = (now: number) => {
      if (!startRef.current) return;
      const next = Math.min(1, (now - startRef.current) / DURATION);
      setProgress(next);

      if (next >= 1) {
        setHolding(false);
        setConfirmed(true);
        onAction('02C');
        resetRef.current = window.setTimeout(() => {
          setConfirmed(false);
          setProgress(0);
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
      onPointerDown={startHold}
      onPointerUp={stopHold}
      onPointerLeave={stopHold}
      onPointerCancel={stopHold}
      onKeyDown={(e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          stopHold();
        }
      }}
      whileHover={!holding && !confirmed ? { y: -2 } : undefined}
      animate={{ scale: confirmed ? [1, 1.05, 1] : holding ? 0.97 : 1 }}
      transition={{ duration: 0.14 }}
      className={`relative h-12 w-48 overflow-hidden rounded-xl border text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors ${
        confirmed
          ? 'border-sky-600 bg-sky-600 text-white shadow-lg shadow-sky-600/20'
          : 'border-sky-200 bg-sky-50/40 text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-200'
      }`}
    >
      {/* Rising liquid fill */}
      {!confirmed && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-full bg-sky-600"
          style={{
            transform: `translateY(${(1 - progress) * 100}%)`,
            transition: holding ? 'none' : 'transform 260ms ease-out',
          }}
        >
          {/* Animated wave crest */}
          <motion.svg
            viewBox="0 0 240 18"
            preserveAspectRatio="none"
            animate={holding ? { x: [0, -60] } : { x: 0 }}
            transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
            className="absolute -top-3 left-0 h-4 w-[320px] fill-sky-600"
          >
            <path d="M0 9 Q 30 0 60 9 T 120 9 T 180 9 T 240 9 T 300 9 T 360 9 V 18 H 0 Z" />
          </motion.svg>
        </div>
      )}

      <span className="relative z-10 flex items-center justify-center gap-2 px-4">
        {confirmed ? (
          <>
            <Check className="h-4 w-4" />
            <span>Chamber Full</span>
          </>
        ) : (
          <span>{holding ? 'Filling Tank…' : 'Hold Liquid Fill'}</span>
        )}
      </span>

      {!confirmed && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 text-white"
          style={{
            clipPath: `inset(${(1 - progress) * 100}% 0% 0% 0%)`,
            transition: holding ? 'none' : 'clip-path 260ms ease-out',
          }}
        >
          <span>{holding ? 'Filling Tank…' : 'Hold Liquid Fill'}</span>
        </span>
      )}
    </motion.button>
  );
}

/* ========================================================================== */
/* GROUP 03 VARIATIONS — Spring Physics Toggle (3 unique designs)             */
/* ========================================================================== */

/* 03A: 3D Magnetic Rocker Seesaw */
function Var03ARockerSeesaw({ onAction }: SpecimenProps) {
  const [on, setOn] = useState(false);

  const toggle = () => {
    setOn((p) => !p);
    onAction('03A');
  };

  return (
    <div style={{ perspective: 600 }}>
      <motion.button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="3D rocker switch"
        onClick={toggle}
        animate={{ rotateY: on ? 10 : -10 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 420, damping: 20 }}
        className="relative flex h-11 w-36 items-center rounded-xl border border-zinc-300 bg-zinc-100 p-1 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-900 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
      >
        <motion.span
          layout
          animate={{ x: on ? 68 : 0 }}
          transition={{ type: 'spring', stiffness: 520, damping: 22 }}
          className={`absolute left-1 top-1 bottom-1 w-[68px] rounded-lg shadow-sm ${
            on
              ? 'bg-emerald-500'
              : 'bg-white dark:bg-zinc-800'
          }`}
        />
        <span
          className={`relative z-10 flex-1 text-center text-xs font-semibold transition-colors ${
            !on ? 'text-zinc-900 dark:text-zinc-100' : 'text-zinc-400'
          }`}
        >
          OFF
        </span>
        <span
          className={`relative z-10 flex-1 text-center text-xs font-semibold transition-colors ${
            on ? 'text-white' : 'text-zinc-400'
          }`}
        >
          ON
        </span>
      </motion.button>
    </div>
  );
}

/* 03B: Morphing Elastic Pill Switch with Vertical Label Roll */
function Var03BMorphingStatusSwitch({ onAction }: SpecimenProps) {
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);

  const toggle = () => {
    setActive((p) => !p);
    onAction('03B');
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={active}
      aria-label="Morphing status switch"
      onClick={toggle}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      className={`relative flex h-11 w-40 items-center justify-between rounded-full border p-1.5 cursor-pointer transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 ${
        active
          ? 'border-indigo-500/40 bg-indigo-600 text-white'
          : 'border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
      }`}
    >
      <motion.span
        animate={{
          x: active ? (pressed ? 104 : 112) : 0,
          width: pressed ? 40 : 32,
          rotate: active ? 180 : 0,
        }}
        transition={{ type: 'spring', stiffness: 520, damping: 24 }}
        className="flex h-8 items-center justify-center rounded-full bg-white shadow-sm"
      >
        {active ? (
          <Zap className="h-3.5 w-3.5 text-indigo-600" />
        ) : (
          <Moon className="h-3.5 w-3.5 text-zinc-500" />
        )}
      </motion.span>

      <div
        className={`pointer-events-none absolute inset-y-0 flex items-center overflow-hidden text-xs font-semibold transition-all duration-200 ${
          active ? 'left-4 right-11 justify-start' : 'left-11 right-4 justify-end'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={active ? 'armed' : 'idle'}
            initial={{ y: active ? 12 : -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: active ? -12 : 12, opacity: 0 }}
            transition={{ duration: 0.16 }}
          >
            {active ? 'Active' : 'Standby'}
          </motion.span>
        </AnimatePresence>
      </div>
    </button>
  );
}

/* 03C: Industrial Knurled Rail Switch */
function Var03CKnurledRailSwitch({ onAction }: SpecimenProps) {
  const [engaged, setEngaged] = useState(false);

  const toggle = () => {
    setEngaged((p) => !p);
    onAction('03C');
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={engaged}
      aria-label="Industrial rail switch"
      onClick={toggle}
      className="group relative flex h-11 w-28 items-center rounded-lg border border-zinc-300 bg-zinc-200/80 p-1 shadow-inner cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-900 dark:focus-visible:ring-offset-zinc-950"
    >
      {/* Internal rail ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between"
      >
        {[0, 1, 2, 3, 4].map((dot) => (
          <span
            key={dot}
            className={`h-1 w-1 rounded-full transition-colors duration-200 ${
              engaged ? 'bg-amber-500/70' : 'bg-zinc-400/60 dark:bg-zinc-600'
            }`}
          />
        ))}
      </span>

      {/* Knurled metallic thumb */}
      <motion.span
        animate={{ x: engaged ? 54 : 0 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 640, damping: 20 }}
        className={`relative z-10 flex h-8 w-12 items-center justify-center gap-1 rounded-md border shadow-sm transition-colors ${
          engaged
            ? 'border-amber-600 bg-amber-500 text-zinc-950'
            : 'border-zinc-300 bg-white text-zinc-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
        }`}
      >
        <span className="h-3.5 w-[1.5px] rounded-full bg-current opacity-50" />
        <span className="h-3.5 w-[1.5px] rounded-full bg-current opacity-75" />
        <span className="h-3.5 w-[1.5px] rounded-full bg-current opacity-50" />
      </motion.span>
    </button>
  );
}

/* ========================================================================== */
/* GROUP 05 VARIATIONS — Paper Plane Flight (3 unique designs, stalled)       */
/* ========================================================================== */

/* 05A: Curved Arc Trajectory with Dotted Contrail */
function Var05AContrailArc({ onAction }: SpecimenProps) {
  const [phase, setPhase] = useState<'idle' | 'flying' | 'done'>('idle');
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => timers.current.forEach((t) => window.clearTimeout(t));
  }, []);

  const handleClick = () => {
    if (phase !== 'idle') return;
    setPhase('flying');

    const t1 = window.setTimeout(() => {
      setPhase('done');
      onAction('05A');
      const t2 = window.setTimeout(() => setPhase('idle'), 1350);
      timers.current.push(t2);
    }, 860);
    timers.current.push(t1);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={phase === 'idle' ? { y: -2 } : undefined}
      whileTap={phase === 'idle' ? { scale: 0.96 } : undefined}
      className={`group relative flex h-12 w-44 items-center justify-center overflow-hidden rounded-full px-5 text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors duration-200 ${
        phase === 'done'
          ? 'bg-emerald-600 text-white'
          : 'bg-blue-600 text-white hover:bg-blue-500 shadow-sm shadow-blue-600/20'
      }`}
    >
      {phase === 'idle' && (
        <span className="flex items-center gap-2">
          <Send className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-12" />
          <span>Arc Dispatch</span>
        </span>
      )}

      {phase === 'flying' && (
        <div className="relative flex h-full w-full items-center justify-center">
          {/* Dotted curved contrail SVG */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 176 48"
            fill="none"
          >
            <motion.path
              d="M 20 34 Q 82 38 164 8"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="1.75"
              strokeDasharray="4 4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: [1, 1, 0] }}
              transition={{ duration: 0.82, ease: 'easeOut' }}
            />
          </svg>

          <motion.span
            initial={{ x: -64, y: 12, rotate: 14, scale: 0.9 }}
            animate={{
              x: [-64, 0, 86],
              y: [12, 8, -22],
              rotate: [14, -8, -24],
              opacity: [1, 1, 0],
            }}
            transition={{ duration: 0.82, times: [0, 0.45, 1], ease: 'easeInOut' }}
          >
            <Send className="h-4 w-4" />
          </motion.span>
        </div>
      )}

      {phase === 'done' && (
        <motion.span
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-1.5"
        >
          <Check className="h-4 w-4" />
          <span>Delivered</span>
        </motion.span>
      )}
    </motion.button>
  );
}

/* 05B: Envelope-to-Plane Fold & Horizontal Return */
function Var05BFoldAndGlide({ onAction }: SpecimenProps) {
  const [phase, setPhase] = useState<'idle' | 'folding' | 'flying' | 'done'>(
    'idle',
  );
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => timers.current.forEach((t) => window.clearTimeout(t));
  }, []);

  const handleClick = () => {
    if (phase !== 'idle') return;
    setPhase('folding');

    const t1 = window.setTimeout(() => setPhase('flying'), 260);
    const t2 = window.setTimeout(() => {
      setPhase('done');
      onAction('05B');
      const t3 = window.setTimeout(() => setPhase('idle'), 1350);
      timers.current.push(t3);
    }, 900);

    timers.current.push(t1, t2);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={phase === 'idle' ? { y: -2 } : undefined}
      whileTap={phase === 'idle' ? { scale: 0.96 } : undefined}
      className={`relative flex h-12 w-44 items-center justify-center overflow-hidden rounded-xl border px-5 text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950 transition-colors duration-200 ${
        phase === 'done'
          ? 'border-emerald-600 bg-emerald-600 text-white'
          : 'border-zinc-200 bg-white text-zinc-900 shadow-xs hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700'
      }`}
    >
      {phase === 'idle' && (
        <span className="flex items-center gap-2">
          <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span>Fold &amp; Send</span>
        </span>
      )}

      {phase === 'folding' && (
        <motion.span
          initial={{ scaleX: 1.2, scaleY: 1, rotate: 0 }}
          animate={{ scaleX: 0.85, scaleY: 0.65, rotate: -10 }}
          transition={{ duration: 0.24 }}
          className="text-blue-600 dark:text-blue-400"
        >
          <Mail className="h-5 w-5" />
        </motion.span>
      )}

      {phase === 'flying' && (
        <motion.span
          initial={{ x: -12, scale: 0.85, opacity: 1 }}
          animate={{ x: [-12, -22, 110], scale: [0.85, 0.95, 1.05], opacity: [1, 1, 0] }}
          transition={{ duration: 0.6, times: [0, 0.2, 1], ease: 'easeIn' }}
          className="text-blue-600 dark:text-blue-400"
        >
          <Send className="h-5 w-5 rotate-45" />
        </motion.span>
      )}

      {phase === 'done' && (
        <motion.span
          initial={{ x: -24, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 26 }}
          className="flex items-center gap-1.5"
        >
          <Check className="h-4 w-4" />
          <span>Mailed</span>
        </motion.span>
      )}
    </motion.button>
  );
}

/* 05C: Supersonic Boom Launch (Shockwave ring + speed streaks) */
function Var05CSupersonicBoom({ onAction }: SpecimenProps) {
  const [phase, setPhase] = useState<'idle' | 'launching' | 'done'>('idle');
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => timers.current.forEach((t) => window.clearTimeout(t));
  }, []);

  const handleClick = () => {
    if (phase !== 'idle') return;
    setPhase('launching');

    const t1 = window.setTimeout(() => {
      setPhase('done');
      onAction('05C');
      const t2 = window.setTimeout(() => setPhase('idle'), 1350);
      timers.current.push(t2);
    }, 820);
    timers.current.push(t1);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={phase === 'idle' ? { y: -2 } : undefined}
      whileTap={phase === 'idle' ? { scale: 0.95 } : undefined}
      className={`relative flex h-12 w-44 items-center justify-center overflow-hidden rounded-xl px-5 text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors duration-200 ${
        phase === 'done'
          ? 'bg-emerald-600 text-white'
          : 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white'
      }`}
    >
      {phase === 'idle' && (
        <span className="flex items-center gap-2">
          <Send className="h-4 w-4" />
          <span>Jet Launch</span>
        </span>
      )}

      {phase === 'launching' && (
        <div className="relative flex h-full w-full items-center justify-center">
          {/* Sonic boom ring */}
          <motion.span
            initial={{ scale: 0.3, opacity: 0.9 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: 'easeOut' }}
            className="absolute h-6 w-3 rounded-full border-2 border-cyan-400"
          />

          {/* Speed streaks */}
          {[-6, 0, 6].map((offsetY, i) => (
            <motion.span
              key={i}
              initial={{ x: -30, opacity: 0, scaleX: 0.4 }}
              animate={{ x: 40, opacity: [0, 0.9, 0], scaleX: [0.4, 1.4, 0.2] }}
              transition={{ duration: 0.45, delay: 0.18 + i * 0.05 }}
              style={{ top: `calc(50% + ${offsetY}px)` }}
              className="absolute h-[1.5px] w-8 bg-cyan-300"
            />
          ))}

          <motion.span
            initial={{ x: 0, rotate: 45 }}
            animate={{
              x: [-16, -24, 110],
              y: [0, 2, -6],
              opacity: [1, 1, 0],
            }}
            transition={{ duration: 0.72, times: [0, 0.22, 1], ease: [0.5, 0, 1, 0.4] }}
          >
            <Send className="h-5 w-5" />
          </motion.span>
        </div>
      )}

      {phase === 'done' && (
        <motion.span
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-1.5"
        >
          <Check className="h-4 w-4" />
          <span>Transmitted</span>
        </motion.span>
      )}
    </motion.button>
  );
}

/* ========================================================================== */
/* GROUP 09 VARIATIONS — Fuse Countdown (3 unique cancelable stalled designs) */
/* ========================================================================== */

/* 09A: 10-Block Segmented Reactor Drain */
function Var09ASegmentedDrain({ onAction }: SpecimenProps) {
  const [state, setState] = useState<'idle' | 'arming' | 'done'>('idle');
  const [remainingMs, setRemainingMs] = useState(1800);
  const rafRef = useRef<number | null>(null);
  const resetRef = useRef<number | null>(null);
  const DURATION = 1800;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (resetRef.current) window.clearTimeout(resetRef.current);
    };
  }, []);

  const handleClick = () => {
    if (state === 'done') return;
    if (state === 'arming') {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      setState('idle');
      setRemainingMs(DURATION);
      return;
    }

    setState('arming');
    const start = performance.now();
    const tick = (now: number) => {
      const left = Math.max(0, DURATION - (now - start));
      setRemainingMs(left);
      if (left <= 0) {
        setState('done');
        onAction('09A');
        resetRef.current = window.setTimeout(() => {
          setState('idle');
          setRemainingMs(DURATION);
        }, 1450);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const activeSegments = Math.ceil((remainingMs / DURATION) * 10);

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={{ y: -1.5 }}
      whileTap={{ scale: 0.96 }}
      className={`relative flex h-12 w-48 flex-col items-center justify-center overflow-hidden rounded-xl border px-4 text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors ${
        state === 'done'
          ? 'border-emerald-600 bg-emerald-600 text-white'
          : state === 'arming'
            ? 'border-amber-500/50 bg-amber-500/10 text-amber-800 dark:text-amber-300'
            : 'border-zinc-200 bg-white text-zinc-900 shadow-xs hover:border-amber-400/70 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100'
      }`}
    >
      <span className="flex items-center gap-2 text-xs font-semibold">
        {state === 'idle' && (
          <>
            <Timer className="h-3.5 w-3.5 text-amber-500" />
            <span className="text-sm font-medium">Reactor Arm</span>
          </>
        )}
        {state === 'arming' && (
          <span className="font-mono-tabular flex items-center gap-1.5">
            <X className="h-3.5 w-3.5" />
            <span>Abort · {(remainingMs / 1000).toFixed(1)}s</span>
          </span>
        )}
        {state === 'done' && (
          <span className="flex items-center gap-1.5 text-sm font-medium">
            <Check className="h-4 w-4" />
            <span>Executed</span>
          </span>
        )}
      </span>

      {state === 'arming' && (
        <span
          aria-hidden="true"
          className="mt-1.5 flex w-full gap-1"
        >
          {Array.from({ length: 10 }, (_, idx) => (
            <span
              key={idx}
              className={`h-1 flex-1 rounded-full transition-colors duration-100 ${
                idx < activeSegments
                  ? 'bg-amber-500'
                  : 'bg-zinc-200 dark:bg-zinc-700'
              }`}
            />
          ))}
        </span>
      )}
    </motion.button>
  );
}

/* 09B: Embedded Radial Dial Countdown */
function Var09BDialCountdown({ onAction }: SpecimenProps) {
  const [state, setState] = useState<'idle' | 'arming' | 'done'>('idle');
  const [remainingMs, setRemainingMs] = useState(1600);
  const rafRef = useRef<number | null>(null);
  const resetRef = useRef<number | null>(null);
  const DURATION = 1600;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (resetRef.current) window.clearTimeout(resetRef.current);
    };
  }, []);

  const handleClick = () => {
    if (state === 'done') return;
    if (state === 'arming') {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      setState('idle');
      setRemainingMs(DURATION);
      return;
    }
    setState('arming');
    const start = performance.now();
    const tick = (now: number) => {
      const left = Math.max(0, DURATION - (now - start));
      setRemainingMs(left);
      if (left <= 0) {
        setState('done');
        onAction('09B');
        resetRef.current = window.setTimeout(() => {
          setState('idle');
          setRemainingMs(DURATION);
        }, 1450);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const ratio = remainingMs / DURATION;
  const r = 10;
  const c = 2 * Math.PI * r;

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      className={`relative flex h-12 w-48 items-center justify-center gap-2.5 rounded-full px-5 text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors ${
        state === 'done'
          ? 'bg-emerald-600 text-white'
          : state === 'arming'
            ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
            : 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white'
      }`}
    >
      {state === 'idle' && (
        <>
          <Timer className="h-4 w-4" />
          <span>Dial Countdown</span>
        </>
      )}

      {state === 'arming' && (
        <>
          <svg className="h-6 w-6 -rotate-90" viewBox="0 0 26 26" fill="none">
            <circle
              cx="13"
              cy="13"
              r={r}
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="2.5"
            />
            <circle
              cx="13"
              cy="13"
              r={r}
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={c * (1 - ratio)}
            />
          </svg>
          <span className="font-mono-tabular text-xs font-semibold">
            Tap to Cancel ({Math.ceil(remainingMs / 1000)})
          </span>
        </>
      )}

      {state === 'done' && (
        <>
          <Check className="h-4 w-4" />
          <span>Deployed</span>
        </>
      )}
    </motion.button>
  );
}

/* 09C: Sliding Burn-Down Safety Cover */
function Var09CSafetyVisor({ onAction }: SpecimenProps) {
  const [state, setState] = useState<'idle' | 'arming' | 'done'>('idle');
  const [remainingMs, setRemainingMs] = useState(1500);
  const rafRef = useRef<number | null>(null);
  const resetRef = useRef<number | null>(null);
  const DURATION = 1500;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (resetRef.current) window.clearTimeout(resetRef.current);
    };
  }, []);

  const handleClick = () => {
    if (state === 'done') return;
    if (state === 'arming') {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      setState('idle');
      setRemainingMs(DURATION);
      return;
    }
    setState('arming');
    const start = performance.now();
    const tick = (now: number) => {
      const left = Math.max(0, DURATION - (now - start));
      setRemainingMs(left);
      if (left <= 0) {
        setState('done');
        onAction('09C');
        resetRef.current = window.setTimeout(() => {
          setState('idle');
          setRemainingMs(DURATION);
        }, 1450);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const pct = (remainingMs / DURATION) * 100;

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={{ y: -1.5 }}
      whileTap={{ scale: 0.96 }}
      className={`relative flex h-12 w-48 items-center justify-center overflow-hidden rounded-xl border px-5 text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors ${
        state === 'done'
          ? 'border-emerald-600 bg-emerald-600 text-white'
          : state === 'arming'
            ? 'border-rose-500 bg-rose-950/90 text-white dark:bg-rose-950'
            : 'border-zinc-200 bg-zinc-50 text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800'
      }`}
    >
      {/* Burn-down safety bar */}
      {state === 'arming' && (
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 bg-rose-600"
          style={{ width: `${pct}%` }}
        />
      )}

      <span className="relative z-10 flex items-center gap-2">
        {state === 'idle' && <span>Safety Fuse</span>}
        {state === 'arming' && (
          <span className="font-mono-tabular text-xs font-semibold">
            Cancel · {(remainingMs / 1000).toFixed(1)}s
          </span>
        )}
        {state === 'done' && (
          <>
            <Check className="h-4 w-4" />
            <span>Detonated</span>
          </>
        )}
      </span>
    </motion.button>
  );
}

/* ========================================================================== */
/* GROUP 11 VARIATIONS — Orbiting Border Beam (3 unique designs)              */
/* ========================================================================== */

/* 11A: Dual Counter-Orbiting Beams */
function Var11ADualCounterBeam({ onAction }: SpecimenProps) {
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
    onAction('11A');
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
      className="relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full p-[1.5px] whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-zinc-200 dark:bg-zinc-800"
      />

      {/* Clockwise cyan beam */}
      <motion.span
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: bursting ? 0.65 : 2.6,
        }}
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg 290deg, #06b6d4 335deg, transparent 360deg)',
        }}
        className={`absolute inset-[-120%] transition-opacity duration-300 ${
          hovered || bursting ? 'opacity-100' : 'opacity-30'
        }`}
      />

      {/* Counter-clockwise violet beam */}
      <motion.span
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: bursting ? 0.65 : 2.6,
        }}
        style={{
          background:
            'conic-gradient(from 180deg, transparent 0deg 290deg, #8b5cf6 335deg, transparent 360deg)',
        }}
        className={`absolute inset-[-120%] transition-opacity duration-300 ${
          hovered || bursting ? 'opacity-100' : 'opacity-30'
        }`}
      />

      <span className="relative z-10 flex h-full items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <Sparkles
          className={`h-4 w-4 transition-transform duration-300 ${
            bursting
              ? 'scale-125 text-cyan-500'
              : hovered
                ? 'rotate-12 text-violet-500'
                : 'text-zinc-400'
          }`}
        />
        <span>{bursting ? 'Dual Burst' : 'Dual Orbit'}</span>
      </span>
    </motion.button>
  );
}

/* 11B: Cursor-Tracking Border Spotlight */
function Var11BCursorSpotlight({ onAction }: SpecimenProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const [pos, setPos] = useState({ x: 90, y: 24 });
  const [hovered, setHovered] = useState(false);
  const [flash, setFlash] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleClick = () => {
    setFlash(true);
    onAction('11B');
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setFlash(false), 550);
  };

  return (
    <motion.button
      ref={btnRef}
      type="button"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      onClick={handleClick}
      whileTap={{ scale: 0.96 }}
      className="relative inline-flex h-12 items-center justify-center overflow-hidden rounded-xl p-[1.5px] whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-xl bg-zinc-200 dark:bg-zinc-800"
      />

      {/* Pointer-following radial edge glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-200"
        style={{
          opacity: hovered || flash ? 1 : 0,
          background: flash
            ? 'radial-gradient(220px circle at 50% 50%, #10b981, transparent 70%)'
            : `radial-gradient(96px circle at ${pos.x}px ${pos.y}px, #10b981, transparent 75%)`,
        }}
      />

      <span className="relative z-10 flex h-full items-center gap-2 rounded-[10.5px] bg-white px-6 text-sm font-medium text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <span>{flash ? 'Captured ✓' : 'Edge Spotlight'}</span>
      </span>
    </motion.button>
  );
}

/* 11C: Prismatic SVG Dash Perimeter Laser */
function Var11CPerimeterLaser({ onAction }: SpecimenProps) {
  const [hovered, setHovered] = useState(false);
  const [synced, setSynced] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    setSynced(true);
    onAction('11C');
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setSynced(false), 900);
  };

  return (
    <motion.button
      type="button"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={handleClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="relative flex h-12 w-44 items-center justify-center rounded-xl bg-zinc-50 text-sm font-medium text-zinc-900 whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:bg-zinc-900 dark:text-zinc-100 dark:focus-visible:ring-offset-zinc-950"
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 176 48"
        fill="none"
      >
        <rect
          x="1"
          y="1"
          width="174"
          height="46"
          rx="11"
          stroke="currentColor"
          strokeOpacity={0.14}
          strokeWidth="1.5"
        />
        <motion.rect
          x="1"
          y="1"
          width="174"
          height="46"
          rx="11"
          stroke={synced ? '#10b981' : '#6366f1'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="68 352"
          animate={{
            strokeDashoffset: [0, -420],
            opacity: hovered || synced ? 1 : 0.35,
          }}
          transition={{
            strokeDashoffset: {
              repeat: Infinity,
              ease: 'linear',
              duration: synced ? 0.65 : hovered ? 1.4 : 3.2,
            },
            opacity: { duration: 0.2 },
          }}
        />
      </svg>

      <span className="relative z-10 flex items-center gap-2">
        {synced ? (
          <>
            <Check className="h-4 w-4 text-emerald-500" />
            <span>Laser Synced</span>
          </>
        ) : (
          <span>Perimeter Laser</span>
        )}
      </span>
    </motion.button>
  );
}

/* ========================================================================== */
/* SHOWCASE ASSEMBLY                                                          */
/* ========================================================================== */

interface VariationGroup {
  baseId: string;
  baseTitle: string;
  subtitle: string;
  items: {
    id: string;
    title: string;
    behaviorNote: string;
    Component: React.ComponentType<SpecimenProps>;
  }[];
}

const VARIATION_GROUPS: VariationGroup[] = [
  {
    baseId: '02',
    baseTitle: '02 · Hold to Confirm',
    subtitle: 'Three tactile charge mechanics for critical confirmation',
    items: [
      {
        id: '02A',
        title: 'Radial Ring Hold',
        behaviorNote: 'Circular SVG charge · 1.1s',
        Component: Var02ARadialHold,
      },
      {
        id: '02B',
        title: 'Dual Clamp Hold',
        behaviorNote: 'Opposing gates meet · 1.1s',
        Component: Var02BDualClamp,
      },
      {
        id: '02C',
        title: 'Rising Wave Hold',
        behaviorNote: 'Liquid crest gauge · 1.2s',
        Component: Var02CRisingWaveHold,
      },
    ],
  },
  {
    baseId: '03',
    baseTitle: '03 · Spring Physics Toggle',
    subtitle: 'Three mechanical & elastic switch interpretations',
    items: [
      {
        id: '03A',
        title: '3D Rocker Seesaw',
        behaviorNote: 'Perspective tilt spring',
        Component: Var03ARockerSeesaw,
      },
      {
        id: '03B',
        title: 'Morphing Status Pill',
        behaviorNote: 'Elastic thumb + label roll',
        Component: Var03BMorphingStatusSwitch,
      },
      {
        id: '03C',
        title: 'Knurled Rail Switch',
        behaviorNote: 'Hardware notch recoil',
        Component: Var03CKnurledRailSwitch,
      },
    ],
  },
  {
    baseId: '05',
    baseTitle: '05 · Paper Plane Flight',
    subtitle: 'Three stalled post-click trajectories before confirmation',
    items: [
      {
        id: '05A',
        title: 'Contrail Arc Flight',
        behaviorNote: 'Stalls action · Dotted path',
        Component: Var05AContrailArc,
      },
      {
        id: '05B',
        title: 'Envelope Fold & Glide',
        behaviorNote: 'Stalls action · Morph jet',
        Component: Var05BFoldAndGlide,
      },
      {
        id: '05C',
        title: 'Supersonic Boom Jet',
        behaviorNote: 'Stalls action · Shock ring',
        Component: Var05CSupersonicBoom,
      },
    ],
  },
  {
    baseId: '09',
    baseTitle: '09 · Fuse Countdown',
    subtitle: 'Three cancelable stalled countdown mechanisms',
    items: [
      {
        id: '09A',
        title: 'Segmented Reactor Drain',
        behaviorNote: 'Stalls action · 10-step bar',
        Component: Var09ASegmentedDrain,
      },
      {
        id: '09B',
        title: 'Radial Dial Countdown',
        behaviorNote: 'Stalls action · Embedded arc',
        Component: Var09BDialCountdown,
      },
      {
        id: '09C',
        title: 'Burn-Down Safety Visor',
        behaviorNote: 'Stalls action · Reverse bar',
        Component: Var09CSafetyVisor,
      },
    ],
  },
  {
    baseId: '11',
    baseTitle: '11 · Orbiting Border Beam',
    subtitle: 'Three perimeter lighting & energy sweep explorations',
    items: [
      {
        id: '11A',
        title: 'Dual Counter-Orbit',
        behaviorNote: 'Opposing cyan + violet',
        Component: Var11ADualCounterBeam,
      },
      {
        id: '11B',
        title: 'Cursor Edge Spotlight',
        behaviorNote: 'Pointer-tracking glow',
        Component: Var11BCursorSpotlight,
      },
      {
        id: '11C',
        title: 'Perimeter SVG Laser',
        behaviorNote: 'Tracing dash + sync pulse',
        Component: Var11CPerimeterLaser,
      },
    ],
  },
];

interface FireRecord {
  count: number;
  lastFiredAt: number;
}

interface ButtonVariationsShowcaseProps {
  resetSignal?: number;
  onActionRecorded?: () => void;
}

export function ButtonVariationsShowcase({
  resetSignal = 0,
  onActionRecorded,
}: ButtonVariationsShowcaseProps) {
  const [records, setRecords] = useState<Record<string, FireRecord>>({});

  useEffect(() => {
    if (resetSignal > 0) {
      setRecords({});
    }
  }, [resetSignal]);

  const handleAction = useCallback(
    (id: string) => {
      setRecords((prev) => {
        const current = prev[id] ?? { count: 0, lastFiredAt: 0 };
        return {
          ...prev,
          [id]: {
            count: current.count + 1,
            lastFiredAt: Date.now(),
          },
        };
      });
      onActionRecorded?.();
    },
    [onActionRecorded],
  );

  return (
    <div className="space-y-12">
      {VARIATION_GROUPS.map((group) => (
        <section
          key={group.baseId}
          aria-labelledby={`group-${group.baseId}-heading`}
        >
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-200/70 pb-3 dark:border-zinc-800/70">
            <h2
              id={`group-${group.baseId}-heading`}
              className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
            >
              {group.baseTitle}
            </h2>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              {group.subtitle}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-2">
            {group.items.map(({ id, title, behaviorNote, Component }) => {
              const rec = records[id] ?? { count: 0, lastFiredAt: 0 };
              return (
                <SpecimenFrame
                  key={id}
                  index={id}
                  title={title}
                  behaviorNote={behaviorNote}
                  fireCount={rec.count}
                  lastFiredAt={rec.lastFiredAt}
                >
                  <Component onAction={handleAction} />
                </SpecimenFrame>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
