import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from 'motion/react';
import {
  ArrowRight,
  Lock,
  ShieldAlert,
  Send,
  Check,
  Sparkles,
  Terminal,
  Rocket,
  KeyRound,
  Moon,
  Sun,
} from 'lucide-react';
import type { SpecimenProps } from './SpecimenFrame';

/* -------------------------------------------------------------------------- */
/* 01. Spin Load to Check (Post-click stall)                                  */
/* -------------------------------------------------------------------------- */
export function Btn01SpinToCheck({ onAction }: SpecimenProps) {
  const [phase, setPhase] = useState<'idle' | 'loading' | 'success'>('idle');
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => timers.current.forEach((t) => window.clearTimeout(t));
  }, []);

  const handleClick = () => {
    if (phase !== 'idle') return;
    setPhase('loading');

    const t1 = window.setTimeout(() => {
      setPhase('success');
      onAction('01');
      const t2 = window.setTimeout(() => {
        setPhase('idle');
      }, 1500);
      timers.current.push(t2);
    }, 1150);

    timers.current.push(t1);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      aria-label="Submit changes"
      animate={{
        width: phase === 'loading' ? 48 : phase === 'success' ? 148 : 168,
      }}
      whileHover={phase === 'idle' ? { y: -2, scale: 1.02 } : undefined}
      whileTap={phase === 'idle' ? { scale: 0.96 } : undefined}
      transition={{ type: 'spring', stiffness: 460, damping: 30 }}
      className={`relative flex h-12 items-center justify-center overflow-hidden rounded-full text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950 transition-colors duration-200 ${
        phase === 'success'
          ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
          : 'bg-zinc-900 text-white hover:bg-zinc-800 shadow-sm dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white'
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {phase === 'idle' && (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="flex items-center gap-2 px-5"
          >
            <span>Submit Order</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </motion.span>
        )}

        {phase === 'loading' && (
          <motion.span
            key="loading"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.16 }}
            className="flex items-center justify-center"
          >
            <svg
              className="h-5 w-5 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <path
                className="opacity-95"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                d="M12 3a9 9 0 0 1 9 9"
              />
            </svg>
          </motion.span>
        )}

        {phase === 'success' && (
          <motion.span
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 500, damping: 24 }}
            className="flex items-center gap-1.5 px-4"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
              <motion.path
                d="M5 13l4 4L19 7"
                stroke="currentColor"
                strokeWidth="2.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
            <span>Confirmed</span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* 02. Hold to Confirm (Fills while holding for important actions)            */
/* -------------------------------------------------------------------------- */
export function Btn02HoldToConfirm({ onAction }: SpecimenProps) {
  const [progress, setProgress] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const [holding, setHolding] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const DURATION = 1150;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const stopHold = () => {
    setHolding(false);
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (!confirmed) {
      setProgress(0);
    }
  };

  const startHold = () => {
    if (confirmed || holding) return;
    setHolding(true);
    startTimeRef.current = performance.now();

    const step = (now: number) => {
      if (!startTimeRef.current) return;
      const elapsed = now - startTimeRef.current;
      const next = Math.min(1, elapsed / DURATION);
      setProgress(next);

      if (next >= 1) {
        setHolding(false);
        setConfirmed(true);
        onAction('02');
        resetTimerRef.current = window.setTimeout(() => {
          setConfirmed(false);
          setProgress(0);
        }, 1600);
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const tensionShake =
    holding && progress > 0.65
      ? Math.sin(progress * 90) * ((progress - 0.65) * 4)
      : 0;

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
        x: tensionShake,
      }}
      transition={{ duration: 0.14 }}
      className={`relative h-12 w-48 overflow-hidden rounded-xl border text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors ${
        confirmed
          ? 'border-rose-600 bg-rose-600 text-white shadow-lg shadow-rose-600/25'
          : 'border-rose-200 bg-rose-50/60 text-rose-700 hover:border-rose-300 hover:bg-rose-50 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300 dark:hover:border-rose-800'
      }`}
    >
      {/* Sweeping Fill */}
      {!confirmed && (
        <span
          aria-hidden="true"
          className="absolute inset-0 origin-left bg-rose-600 transition-transform ease-linear"
          style={{
            transform: `scaleX(${progress})`,
            transitionDuration: holding ? '0ms' : '240ms',
          }}
        />
      )}

      {/* White overlay text masked cleanly by dual-layer */}
      <span className="relative z-10 flex h-full w-full items-center justify-center gap-2 px-4">
        {confirmed ? (
          <>
            <Check className="h-4 w-4" />
            <span>Action Confirmed</span>
          </>
        ) : (
          <span>{holding ? 'Keep Holding…' : 'Hold to Delete'}</span>
        )}
      </span>

      {!confirmed && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center gap-2 px-4 text-white"
          style={{
            clipPath: `inset(0 ${100 - progress * 100}% 0 0)`,
            transition: holding ? 'none' : 'clip-path 240ms ease-out',
          }}
        >
          <span>{holding ? 'Keep Holding…' : 'Hold to Delete'}</span>
        </span>
      )}
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* 03. Spring Physics Toggle Switch                                           */
/* -------------------------------------------------------------------------- */
export function Btn03SpringToggle({ onAction }: SpecimenProps) {
  const [enabled, setEnabled] = useState(false);
  const [pressed, setPressed] = useState(false);

  const toggle = () => {
    setEnabled((prev) => !prev);
    onAction('03');
  };

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label="Spring physics toggle switch"
        onClick={toggle}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        className={`relative flex h-11 w-[84px] items-center rounded-full p-1.5 cursor-pointer transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950 ${
          enabled
            ? 'bg-emerald-500 shadow-inner shadow-emerald-600/30'
            : 'bg-zinc-200 hover:bg-zinc-300/80 dark:bg-zinc-800 dark:hover:bg-zinc-700'
        }`}
      >
        <motion.span
          layout
          animate={{
            x: enabled ? (pressed ? 34 : 40) : 0,
            width: pressed ? 38 : 32,
          }}
          transition={{
            type: 'spring',
            stiffness: 520,
            damping: 26,
            mass: 0.85,
          }}
          className="flex h-8 items-center justify-center rounded-full bg-white text-zinc-800 shadow-md"
        >
          <motion.span
            animate={{ rotate: enabled ? 360 : 0, scale: pressed ? 0.88 : 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            className="flex items-center justify-center"
          >
            {enabled ? (
              <Sun className="h-4 w-4 text-emerald-600" />
            ) : (
              <Moon className="h-4 w-4 text-zinc-500" />
            )}
          </motion.span>
        </motion.span>
      </button>

      <span className="font-mono-tabular w-8 text-xs font-medium text-zinc-600 dark:text-zinc-400">
        {enabled ? 'ON' : 'OFF'}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 04. Exaggerated Feedback Shake                                             */
/* -------------------------------------------------------------------------- */
export function Btn04ExaggeratedShake({ onAction }: SpecimenProps) {
  const [shakeKey, setShakeKey] = useState(0);
  const [rejected, setRejected] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    setShakeKey((k) => k + 1);
    setRejected(true);
    onAction('04');
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setRejected(false), 900);
  };

  return (
    <motion.button
      key={shakeKey}
      type="button"
      onClick={handleClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      animate={
        shakeKey > 0
          ? {
              x: [0, -18, 18, -15, 15, -10, 10, -5, 5, 0],
              rotate: [0, -3.5, 3.5, -2.5, 2.5, -1.5, 1.5, 0],
              scale: [1, 1.04, 0.96, 1.02, 1],
            }
          : { x: 0, rotate: 0, scale: 1 }
      }
      transition={{ duration: 0.56, ease: 'easeInOut' }}
      className={`group relative flex h-12 items-center gap-2.5 rounded-xl border px-5 text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors duration-150 ${
        rejected
          ? 'border-rose-500 bg-rose-600 text-white shadow-lg shadow-rose-500/30'
          : 'border-zinc-200 bg-white text-zinc-900 shadow-sm hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80'
      }`}
    >
      <motion.span
        animate={rejected ? { rotate: [0, -18, 18, -10, 0] } : { rotate: 0 }}
        transition={{ duration: 0.45 }}
      >
        {rejected ? (
          <ShieldAlert className="h-4 w-4" />
        ) : (
          <Lock className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:-rotate-12 dark:text-zinc-400" />
        )}
      </motion.span>
      <span>{rejected ? 'Access Denied!' : 'Restricted Action'}</span>
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* 05. Paper Plane Post-Click Flight (Stalls action until flight completes)   */
/* -------------------------------------------------------------------------- */
export function Btn05PaperPlaneLaunch({ onAction }: SpecimenProps) {
  const [status, setStatus] = useState<'idle' | 'flying' | 'sent'>('idle');
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => timers.current.forEach((t) => window.clearTimeout(t));
  }, []);

  const handleClick = () => {
    if (status !== 'idle') return;
    setStatus('flying');

    const t1 = window.setTimeout(() => {
      setStatus('sent');
      onAction('05');
      const t2 = window.setTimeout(() => {
        setStatus('idle');
      }, 1400);
      timers.current.push(t2);
    }, 780);

    timers.current.push(t1);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={status === 'idle' ? { y: -2 } : undefined}
      whileTap={status === 'idle' ? { scale: 0.96 } : undefined}
      className={`group relative flex h-12 w-44 items-center justify-center overflow-hidden rounded-xl px-5 text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors duration-200 ${
        status === 'sent'
          ? 'bg-emerald-600 text-white'
          : 'bg-blue-600 text-white hover:bg-blue-500 shadow-sm shadow-blue-600/20'
      }`}
    >
      <AnimatePresence mode="wait">
        {status === 'idle' && (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2"
          >
            <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <span>Send Message</span>
          </motion.span>
        )}

        {status === 'flying' && (
          <motion.span
            key="flying"
            className="flex items-center justify-center"
            initial={{ x: 0, y: 0, scale: 1, rotate: 0 }}
            animate={{
              x: [-14, -18, 95],
              y: [4, 6, -42],
              scale: [1, 0.9, 1.15],
              rotate: [0, -14, 12],
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: 0.72,
              times: [0, 0.25, 1],
              ease: [0.32, 0, 0.67, 0],
            }}
          >
            <Send className="h-5 w-5" />
          </motion.span>
        )}

        {status === 'sent' && (
          <motion.span
            key="sent"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: 'spring', stiffness: 450, damping: 26 }}
            className="flex items-center gap-1.5"
          >
            <Check className="h-4 w-4" />
            <span>Dispatched</span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* 06. Elastic Magnetic Cursor-Tracking CTA                                   */
/* -------------------------------------------------------------------------- */
export function Btn06MagneticPull({ onAction }: SpecimenProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const textX = useMotionValue(0);
  const textY = useMotionValue(0);

  const springConfig = { stiffness: 320, damping: 20, mass: 0.6 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);
  const innerX = useSpring(textX, springConfig);
  const innerY = useSpring(textY, springConfig);

  const [ripple, setRipple] = useState<{
    id: number;
    x: number;
    y: number;
  } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * 0.28);
    rawY.set(dy * 0.35);
    textX.set(dx * 0.14);
    textY.set(dy * 0.18);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    textX.set(0);
    textY.set(0);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (rect) {
      setRipple({
        id: Date.now(),
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
    onAction('06');
  };

  return (
    <motion.button
      ref={btnRef}
      type="button"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{ x, y }}
      whileTap={{ scale: 0.94 }}
      className="relative flex h-12 items-center justify-center overflow-hidden rounded-full border border-zinc-900 bg-zinc-900 px-6 text-sm font-medium text-white shadow-sm whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
    >
      {ripple && (
        <motion.span
          key={ripple.id}
          initial={{ scale: 0, opacity: 0.45 }}
          animate={{ scale: 5, opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          onAnimationComplete={() => setRipple(null)}
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 44,
            height: 44,
            marginLeft: -22,
            marginTop: -22,
          }}
          className="pointer-events-none absolute rounded-full bg-white dark:bg-zinc-900"
        />
      )}

      <motion.span
        style={{ x: innerX, y: innerY }}
        className="relative z-10 flex items-center gap-2"
      >
        <Sparkles className="h-4 w-4" />
        <span>Magnetic Pull</span>
      </motion.span>
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* 07. Liquid Fill Curtain Sweep                                              */
/* -------------------------------------------------------------------------- */
export function Btn07LiquidCurtain({ onAction }: SpecimenProps) {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    setClicked(true);
    onAction('07');
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setClicked(false), 600);
  };

  return (
    <motion.button
      type="button"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={handleClick}
      whileTap={{ scale: 0.96 }}
      className="relative flex h-12 items-center justify-center overflow-hidden rounded-full border border-zinc-900 bg-transparent px-7 text-sm font-medium text-zinc-900 whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:border-zinc-100 dark:text-zinc-100 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
    >
      {/* Rising curved liquid backdrop */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          y: hovered ? '0%' : '115%',
          borderRadius: hovered ? '0%' : '50% 50% 0 0',
        }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-none absolute inset-0 ${
          clicked
            ? 'bg-emerald-600'
            : 'bg-zinc-900 dark:bg-zinc-100'
        }`}
      />

      <span
        className={`relative z-10 flex items-center gap-2 transition-colors duration-200 ${
          hovered
            ? 'text-white dark:text-zinc-950'
            : 'text-zinc-900 dark:text-zinc-100'
        }`}
      >
        <span>{clicked ? 'Opened' : 'Liquid Sweep'}</span>
        <ArrowRight
          className={`h-4 w-4 transition-transform duration-300 ${
            hovered ? 'translate-x-1' : ''
          }`}
        />
      </span>
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* 08. Kinetic 3D Tactile Keycap                                              */
/* -------------------------------------------------------------------------- */
export function Btn08TactileKeycap({ onAction }: SpecimenProps) {
  const [pressed, setPressed] = useState(false);

  const handleTrigger = () => {
    onAction('08');
  };

  return (
    <div className="relative inline-block pb-[6px]">
      {/* Recessed base plate */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 top-[6px] rounded-xl bg-zinc-300 dark:bg-zinc-800"
      />
      <motion.button
        type="button"
        onClick={handleTrigger}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') setPressed(true);
        }}
        onKeyUp={(e) => {
          if (e.key === ' ' || e.key === 'Enter') setPressed(false);
        }}
        animate={{
          y: pressed ? 6 : 0,
        }}
        whileHover={!pressed ? { y: -1.5 } : undefined}
        transition={{ type: 'spring', stiffness: 700, damping: 28 }}
        className="relative flex h-11 items-center gap-2 rounded-xl border border-zinc-300 bg-zinc-50 px-5 text-sm font-semibold text-zinc-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:focus-visible:ring-offset-zinc-950"
      >
        <Terminal className="h-4 w-4 text-amber-600 dark:text-amber-400" />
        <span>Run Command</span>
        <kbd className="font-mono-tabular ml-1 rounded border border-zinc-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
          ⌘K
        </kbd>
      </motion.button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 09. Post-Click Fuse Countdown (Stalls action; click again to cancel)       */
/* -------------------------------------------------------------------------- */
export function Btn09FuseCountdown({ onAction }: SpecimenProps) {
  const [state, setState] = useState<'idle' | 'arming' | 'launched'>('idle');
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
    if (state === 'launched') return;
    if (state === 'arming') {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      setState('idle');
      setRemainingMs(DURATION);
      return;
    }

    setState('arming');
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const left = Math.max(0, DURATION - elapsed);
      setRemainingMs(left);

      if (left <= 0) {
        setState('launched');
        onAction('09');
        resetRef.current = window.setTimeout(() => {
          setState('idle');
          setRemainingMs(DURATION);
        }, 1500);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const progress = state === 'arming' ? 1 - remainingMs / DURATION : 0;
  const perimeter = 2 * (176 + 44); // approx SVG rect perimeter

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      className={`relative flex h-12 w-48 items-center justify-center rounded-xl text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 transition-colors duration-200 ${
        state === 'launched'
          ? 'bg-emerald-600 text-white'
          : state === 'arming'
            ? 'bg-amber-500/15 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'
            : 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700'
      }`}
    >
      {/* Perimeter SVG fuse border */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 192 48"
        fill="none"
      >
        <rect
          x="1.5"
          y="1.5"
          width="189"
          height="45"
          rx="11"
          stroke="currentColor"
          strokeOpacity={state === 'arming' ? 0.2 : 0.12}
          strokeWidth="2"
        />
        {state === 'arming' && (
          <rect
            x="1.5"
            y="1.5"
            width="189"
            height="45"
            rx="11"
            stroke="#f59e0b"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={perimeter}
            strokeDashoffset={perimeter * (1 - progress)}
          />
        )}
      </svg>

      <span className="relative z-10 flex items-center gap-2">
        {state === 'idle' && (
          <>
            <Rocket className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <span>Arm &amp; Launch</span>
          </>
        )}
        {state === 'arming' && (
          <span className="font-mono-tabular text-xs font-semibold">
            Cancel ({(remainingMs / 1000).toFixed(1)}s)
          </span>
        )}
        {state === 'launched' && (
          <>
            <Check className="h-4 w-4" />
            <span>Launched</span>
          </>
        )}
      </span>
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. Split-Door Shutter Reveal (Post-click stall)                           */
/* -------------------------------------------------------------------------- */
export function Btn10SplitShutter({ onAction }: SpecimenProps) {
  const [hovered, setHovered] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'verifying' | 'unlocked'>('idle');
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => timers.current.forEach((t) => window.clearTimeout(t));
  }, []);

  const handleClick = () => {
    if (phase !== 'idle') return;
    setPhase('verifying');

    const t1 = window.setTimeout(() => {
      setPhase('unlocked');
      onAction('10');
      const t2 = window.setTimeout(() => {
        setPhase('idle');
      }, 1400);
      timers.current.push(t2);
    }, 900);

    timers.current.push(t1);
  };

  const doorsOpen = phase === 'verifying';

  return (
    <motion.button
      type="button"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={handleClick}
      whileTap={phase === 'idle' ? { scale: 0.97 } : undefined}
      className="relative flex h-12 w-48 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 text-sm font-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:border-zinc-800 dark:bg-zinc-900 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
    >
      {/* Inner mechanism revealed when shutters open */}
      <div className="absolute inset-0 flex items-center justify-center px-4">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: doorsOpen ? '0%' : '-100%' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full bg-emerald-500"
          />
        </div>
      </div>

      {/* Left Shutter */}
      <motion.span
        aria-hidden="true"
        animate={{
          x: doorsOpen ? '-102%' : hovered ? -2.5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className={`absolute inset-y-0 left-0 w-1/2 ${
          phase === 'unlocked'
            ? 'bg-emerald-600'
            : 'bg-zinc-900 dark:bg-zinc-100'
        }`}
      />

      {/* Right Shutter */}
      <motion.span
        aria-hidden="true"
        animate={{
          x: doorsOpen ? '102%' : hovered ? 2.5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className={`absolute inset-y-0 right-0 w-1/2 ${
          phase === 'unlocked'
            ? 'bg-emerald-600'
            : 'bg-zinc-900 dark:bg-zinc-100'
        }`}
      />

      {/* Top label */}
      <motion.span
        animate={{ opacity: doorsOpen ? 0 : 1, scale: doorsOpen ? 0.9 : 1 }}
        transition={{ duration: 0.16 }}
        className={`relative z-10 flex items-center gap-2 ${
          phase === 'unlocked'
            ? 'text-white'
            : 'text-white dark:text-zinc-950'
        }`}
      >
        {phase === 'unlocked' ? (
          <>
            <Check className="h-4 w-4" />
            <span>Vault Open</span>
          </>
        ) : (
          <>
            <KeyRound className="h-4 w-4" />
            <span>Open Vault</span>
          </>
        )}
      </motion.span>
    </motion.button>
  );
}
