import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  type Transition,
  type Variants,
} from 'motion/react';
import { ArrowUpRight, Check, Wand2, X } from 'lucide-react';
import { SpecimenFrame } from './SpecimenFrame';

type AnimationPhase = 'opening' | 'closing';

interface FormAnimationSpec {
  id: string;
  title: string;
  phase: AnimationPhase;
  behaviorNote: string;
  formTitle: string;
  fieldLabel: string;
  fieldPlaceholder: string;
  submitLabel: string;
  variants: Variants;
  transition: Transition;
  usePerspective?: boolean;
  transformOrigin?: string;
  cascadeChildren?: boolean;
  reverseExitChildren?: boolean;
}

const DEFAULT_OPEN_VARIANTS: Variants = {
  initial: { opacity: 0, scale: 0.96, y: 10 },
  animate: { opacity: 1, scale: 1, y: 0 },
};

const DEFAULT_OPEN_TRANSITION: Transition = {
  duration: 0.2,
  ease: [0.16, 1, 0.3, 1],
};

const DEFAULT_CLOSE_EXIT = {
  opacity: 0,
  scale: 0.96,
  y: 8,
  transition: { duration: 0.18, ease: [0.4, 0, 1, 1] as const },
};

const FORM_SPECS: FormAnimationSpec[] = [
  /* ------------------------ 10 OPENING ANIMATIONS ------------------------ */
  {
    id: 'f01',
    title: 'Spring Elastic Pop',
    phase: 'opening',
    behaviorNote: 'Under-damped spring scale',
    formTitle: 'Join Release Notes',
    fieldLabel: 'Email address',
    fieldPlaceholder: 'you@company.com',
    submitLabel: 'Subscribe',
    variants: {
      initial: { opacity: 0, scale: 0.68, y: 16 },
      animate: { opacity: 1, scale: 1, y: 0 },
      exit: DEFAULT_CLOSE_EXIT,
    },
    transition: { type: 'spring', stiffness: 460, damping: 21, mass: 0.85 },
  },
  {
    id: 'f02',
    title: 'Curtain Unveil',
    phase: 'opening',
    behaviorNote: 'Top-down clip reveal',
    formTitle: 'Create Workspace',
    fieldLabel: 'Workspace name',
    fieldPlaceholder: 'Northstar Studio',
    submitLabel: 'Create',
    variants: {
      initial: {
        opacity: 0.9,
        y: -14,
        clipPath: 'inset(0% 0% 100% 0%)',
      },
      animate: {
        opacity: 1,
        y: 0,
        clipPath: 'inset(0% 0% 0% 0%)',
      },
      exit: DEFAULT_CLOSE_EXIT,
    },
    transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
  },
  {
    id: 'f03',
    title: '3D Flip Hinge',
    phase: 'opening',
    behaviorNote: 'Perspective top swing',
    formTitle: 'Invite Collaborator',
    fieldLabel: 'Teammate email',
    fieldPlaceholder: 'alex@studio.io',
    submitLabel: 'Send Invite',
    usePerspective: true,
    transformOrigin: 'top center',
    variants: {
      initial: { opacity: 0, rotateX: -58, y: -26, scale: 0.95 },
      animate: { opacity: 1, rotateX: 0, y: 0, scale: 1 },
      exit: DEFAULT_CLOSE_EXIT,
    },
    transition: { type: 'spring', stiffness: 310, damping: 24 },
  },
  {
    id: 'f04',
    title: 'Bottom Drawer Glide',
    phase: 'opening',
    behaviorNote: 'Smooth upward rise',
    formTitle: 'Request Early Access',
    fieldLabel: 'Work email',
    fieldPlaceholder: 'name@domain.com',
    submitLabel: 'Request Access',
    variants: {
      initial: { opacity: 0, y: 140, scale: 0.96 },
      animate: { opacity: 1, y: 0, scale: 1 },
      exit: DEFAULT_CLOSE_EXIT,
    },
    transition: { duration: 0.44, ease: [0.16, 1, 0.3, 1] },
  },
  {
    id: 'f05',
    title: 'Focus Blur Resolve',
    phase: 'opening',
    behaviorNote: 'Optical depth snap',
    formTitle: 'Quick Feedback',
    fieldLabel: 'One-line note',
    fieldPlaceholder: 'Share what feels crisp…',
    submitLabel: 'Send Note',
    variants: {
      initial: { opacity: 0, scale: 1.1, filter: 'blur(16px)' },
      animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
      exit: DEFAULT_CLOSE_EXIT,
    },
    transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] },
  },
  {
    id: 'f06',
    title: 'Origami Diamond Expand',
    phase: 'opening',
    behaviorNote: 'Four-point polygon unfold',
    formTitle: 'Unlock Beta Key',
    fieldLabel: 'Access code',
    fieldPlaceholder: 'KBL-2026-ALPHA',
    submitLabel: 'Verify Key',
    variants: {
      initial: {
        opacity: 0.4,
        scale: 0.92,
        clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)',
      },
      animate: {
        opacity: 1,
        scale: 1,
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      },
      exit: DEFAULT_CLOSE_EXIT,
    },
    transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
  },
  {
    id: 'f07',
    title: 'Pendulum Swing In',
    phase: 'opening',
    behaviorNote: 'Diagonal arc settle',
    formTitle: 'Rename Project',
    fieldLabel: 'Project title',
    fieldPlaceholder: 'Design System v3',
    submitLabel: 'Save Title',
    variants: {
      initial: { opacity: 0, x: -75, y: -28, rotate: -7, scale: 0.92 },
      animate: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 },
      exit: DEFAULT_CLOSE_EXIT,
    },
    transition: { type: 'spring', stiffness: 360, damping: 24 },
  },
  {
    id: 'f08',
    title: 'Kinetic Card Deal',
    phase: 'opening',
    behaviorNote: 'Lateral snap with tilt',
    formTitle: 'Schedule Reminder',
    fieldLabel: 'Task label',
    fieldPlaceholder: 'Review motion timings',
    submitLabel: 'Schedule',
    variants: {
      initial: { opacity: 0, x: 180, rotate: 6, scale: 0.92 },
      animate: { opacity: 1, x: 0, rotate: 0, scale: 1 },
      exit: DEFAULT_CLOSE_EXIT,
    },
    transition: { type: 'spring', stiffness: 380, damping: 28 },
  },
  {
    id: 'f09',
    title: 'Iris Aperture Expand',
    phase: 'opening',
    behaviorNote: 'Radial circle mask open',
    formTitle: 'Export Configuration',
    fieldLabel: 'Bundle filename',
    fieldPlaceholder: 'motion-tokens.json',
    submitLabel: 'Export File',
    variants: {
      initial: {
        opacity: 0.85,
        scale: 0.92,
        clipPath: 'circle(0% at 50% 50%)',
      },
      animate: {
        opacity: 1,
        scale: 1,
        clipPath: 'circle(85% at 50% 50%)',
      },
      exit: DEFAULT_CLOSE_EXIT,
    },
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
  {
    id: 'f10',
    title: 'Stepped Cascade Build',
    phase: 'opening',
    behaviorNote: 'Choreographed inner stagger',
    formTitle: 'Create API Token',
    fieldLabel: 'Token name',
    fieldPlaceholder: 'CI Deploy Runner',
    submitLabel: 'Generate Token',
    cascadeChildren: true,
    variants: {
      initial: { opacity: 0, y: 18, scale: 0.97 },
      animate: { opacity: 1, y: 0, scale: 1 },
      exit: DEFAULT_CLOSE_EXIT,
    },
    transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
  },

  /* ------------------------ 10 CLOSING ANIMATIONS ------------------------ */
  {
    id: 'f11',
    title: 'Implode & Vanish',
    phase: 'closing',
    behaviorNote: 'Pinpoint collapse exit',
    formTitle: 'Submit Bug Report',
    fieldLabel: 'Summary',
    fieldPlaceholder: 'Describe what happened…',
    submitLabel: 'Submit Report',
    variants: {
      ...DEFAULT_OPEN_VARIANTS,
      exit: {
        opacity: 0,
        scale: [1, 1.04, 0.32],
        filter: 'blur(6px)',
        transition: { duration: 0.34, times: [0, 0.22, 1], ease: 'easeIn' },
      },
    },
    transition: DEFAULT_OPEN_TRANSITION,
  },
  {
    id: 'f12',
    title: 'Gravity Drop Out',
    phase: 'closing',
    behaviorNote: 'Weighted downward fall',
    formTitle: 'Archive Thread',
    fieldLabel: 'Archive reason',
    fieldPlaceholder: 'Resolved in sprint 14',
    submitLabel: 'Archive',
    variants: {
      ...DEFAULT_OPEN_VARIANTS,
      exit: {
        opacity: 0,
        y: 200,
        rotate: 4,
        scale: 0.96,
        transition: { duration: 0.36, ease: [0.55, 0, 1, 0.45] },
      },
    },
    transition: DEFAULT_OPEN_TRANSITION,
  },
  {
    id: 'f13',
    title: '3D Backflip Away',
    phase: 'closing',
    behaviorNote: 'Perspective fold back',
    formTitle: 'Save Draft Copy',
    fieldLabel: 'Draft label',
    fieldPlaceholder: 'Q4 Launch Copy',
    submitLabel: 'Save Draft',
    usePerspective: true,
    transformOrigin: 'bottom center',
    variants: {
      ...DEFAULT_OPEN_VARIANTS,
      exit: {
        opacity: 0,
        rotateX: 52,
        y: -28,
        scale: 0.88,
        transition: { duration: 0.34, ease: [0.4, 0, 1, 1] },
      },
    },
    transition: DEFAULT_OPEN_TRANSITION,
  },
  {
    id: 'f14',
    title: 'Horizontal Shutter Wipe',
    phase: 'closing',
    behaviorNote: 'Centerline slice close',
    formTitle: 'Subscribe Updates',
    fieldLabel: 'Email address',
    fieldPlaceholder: 'team@product.dev',
    submitLabel: 'Confirm',
    variants: {
      initial: {
        opacity: 0,
        scale: 0.96,
        clipPath: 'inset(0% 0% 0% 0%)',
      },
      animate: {
        opacity: 1,
        scale: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
      },
      exit: {
        opacity: 0.2,
        clipPath: 'inset(0% 50% 0% 50%)',
        transition: { duration: 0.32, ease: [0.4, 0, 0.2, 1] },
      },
    },
    transition: DEFAULT_OPEN_TRANSITION,
  },
  {
    id: 'f15',
    title: 'Toss Off-Screen Left',
    phase: 'closing',
    behaviorNote: 'Rotational swipe dismiss',
    formTitle: 'Dismiss Notification',
    fieldLabel: 'Snooze duration',
    fieldPlaceholder: '2 hours',
    submitLabel: 'Apply Snooze',
    variants: {
      ...DEFAULT_OPEN_VARIANTS,
      exit: {
        opacity: 0,
        x: -240,
        y: 28,
        rotate: -12,
        scale: 0.92,
        transition: { duration: 0.34, ease: [0.45, 0, 0.85, 0.5] },
      },
    },
    transition: DEFAULT_OPEN_TRANSITION,
  },
  {
    id: 'f16',
    title: 'Smoke & Blur Dissolve',
    phase: 'closing',
    behaviorNote: 'Soft optical float out',
    formTitle: 'Clear Activity Log',
    fieldLabel: 'Confirmation word',
    fieldPlaceholder: 'Type CLEAR',
    submitLabel: 'Confirm Clear',
    variants: {
      initial: { opacity: 0, scale: 0.96, y: 10, filter: 'blur(0px)' },
      animate: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' },
      exit: {
        opacity: 0,
        y: -26,
        scale: 1.09,
        filter: 'blur(18px)',
        transition: { duration: 0.38, ease: 'easeOut' },
      },
    },
    transition: DEFAULT_OPEN_TRANSITION,
  },
  {
    id: 'f17',
    title: 'Vertical Paper Squash',
    phase: 'closing',
    behaviorNote: 'Flat ribbon crush',
    formTitle: 'Lock Document',
    fieldLabel: 'Passphrase',
    fieldPlaceholder: 'Enter lock phrase',
    submitLabel: 'Lock Now',
    variants: {
      ...DEFAULT_OPEN_VARIANTS,
      exit: {
        opacity: 0,
        scaleY: 0.04,
        scaleX: 1.08,
        transition: { duration: 0.28, ease: [0.55, 0, 1, 0.45] },
      },
    },
    transition: DEFAULT_OPEN_TRANSITION,
  },
  {
    id: 'f18',
    title: 'Iris Pinpoint Collapse',
    phase: 'closing',
    behaviorNote: 'Radial circle mask close',
    formTitle: 'Update Webhook',
    fieldLabel: 'Endpoint URL',
    fieldPlaceholder: 'https://api.example.com/hook',
    submitLabel: 'Save URL',
    variants: {
      initial: {
        opacity: 0,
        scale: 0.96,
        clipPath: 'circle(85% at 50% 50%)',
      },
      animate: {
        opacity: 1,
        scale: 1,
        clipPath: 'circle(85% at 50% 50%)',
      },
      exit: {
        opacity: 0.3,
        scale: 0.9,
        clipPath: 'circle(0% at 50% 50%)',
        transition: { duration: 0.36, ease: [0.4, 0, 0.2, 1] },
      },
    },
    transition: DEFAULT_OPEN_TRANSITION,
  },
  {
    id: 'f19',
    title: 'Spiral Vortex Spin-Out',
    phase: 'closing',
    behaviorNote: '180° rotational shrink',
    formTitle: 'Transfer Ownership',
    fieldLabel: 'Recipient handle',
    fieldPlaceholder: '@morgan',
    submitLabel: 'Transfer',
    variants: {
      ...DEFAULT_OPEN_VARIANTS,
      exit: {
        opacity: 0,
        rotate: 180,
        scale: 0.14,
        transition: { duration: 0.42, ease: [0.45, 0, 0.85, 0.5] },
      },
    },
    transition: DEFAULT_OPEN_TRANSITION,
  },
  {
    id: 'f20',
    title: 'Reverse Stack Peel',
    phase: 'closing',
    behaviorNote: 'Staggered inner exit + peel',
    formTitle: 'Publish Snapshot',
    fieldLabel: 'Version tag',
    fieldPlaceholder: 'v2.4.0',
    submitLabel: 'Publish',
    reverseExitChildren: true,
    variants: {
      ...DEFAULT_OPEN_VARIANTS,
      exit: {
        opacity: 0,
        x: 96,
        y: -36,
        rotate: 5,
        scale: 0.88,
        transition: { duration: 0.36, delay: 0.08, ease: [0.4, 0, 1, 1] },
      },
    },
    transition: DEFAULT_OPEN_TRANSITION,
  },
];

interface FormRecord {
  count: number;
  lastTestedAt: number;
  lastValue?: string;
}

interface FormModalShowcaseProps {
  resetSignal?: number;
  onActionRecorded?: () => void;
}

export function FormModalShowcase({
  resetSignal = 0,
  onActionRecorded,
}: FormModalShowcaseProps) {
  const [activeSpecId, setActiveSpecId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [records, setRecords] = useState<Record<string, FormRecord>>({});
  const [swooshDelta, setSwooshDelta] = useState<{ dx: number; dy: number }>({
    dx: 0,
    dy: -240,
  });
  const inputRef = useRef<HTMLInputElement | null>(null);
  const swooshBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (resetSignal > 0) {
      setRecords({});
    }
  }, [resetSignal]);

  const macSwooshSpec = useMemo<FormAnimationSpec>(() => {
    const { dx, dy } = swooshDelta;
    const isAbove = dy <= 0;
    const skewDir = dx >= 0 ? -1 : 1;

    const neckThin = isAbove
      ? 'polygon(42% 0%, 58% 0%, 60% 100%, 40% 100%)'
      : 'polygon(40% 0%, 60% 0%, 58% 100%, 42% 100%)';
    const neckMid = isAbove
      ? 'polygon(18% 0%, 82% 0%, 98% 100%, 2% 100%)'
      : 'polygon(2% 0%, 98% 0%, 82% 100%, 18% 100%)';
    const neckPinch = isAbove
      ? 'polygon(34% 0%, 66% 0%, 72% 100%, 28% 100%)'
      : 'polygon(28% 0%, 72% 0%, 66% 100%, 34% 100%)';
    const fullRect = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';

    return {
      id: 'f00-mac-swoosh',
      title: 'Mac Magic Swoosh',
      phase: 'opening',
      behaviorNote: 'Genie swoosh open & close',
      formTitle: 'Quick Spotlight Entry',
      fieldLabel: 'Command or note',
      fieldPlaceholder: 'Type anything and press Submit…',
      submitLabel: 'Confirm & Swoosh',
      usePerspective: true,
      transformOrigin: isAbove ? 'top center' : 'bottom center',
      variants: {
        initial: {
          x: dx,
          y: dy,
          scaleX: 0.1,
          scaleY: 0.06,
          skewX: skewDir * 12,
          rotateX: isAbove ? 20 : -20,
          opacity: 0.15,
          clipPath: neckThin,
        },
        animate: {
          x: [dx, dx * 0.42, 0, 0],
          y: [dy, dy * 0.25, isAbove ? 8 : -8, 0],
          scaleX: [0.1, 0.4, 1.02, 1],
          scaleY: [0.06, 1.24, 0.98, 1],
          skewX: [skewDir * 12, skewDir * -5, 0, 0],
          rotateX: [isAbove ? 20 : -20, isAbove ? -4 : 4, 0, 0],
          opacity: [0.15, 0.96, 1, 1],
          clipPath: [neckThin, neckMid, fullRect, fullRect],
          transition: {
            duration: 0.56,
            times: [0, 0.42, 0.82, 1],
            ease: [0.22, 1, 0.36, 1],
          },
        },
        exit: {
          x: [0, dx * 0.28, dx * 0.78, dx],
          y: [0, dy * 0.18, dy * 0.68, dy],
          scaleX: [1, 0.46, 0.22, 0.08],
          scaleY: [1, 1.24, 0.62, 0.05],
          skewX: [0, skewDir * -8, skewDir * 12, 0],
          rotateX: [0, isAbove ? 12 : -12, isAbove ? 22 : -22, 0],
          opacity: [1, 0.98, 0.82, 0],
          clipPath: [fullRect, neckMid, neckPinch, neckThin],
          transition: {
            duration: 0.48,
            times: [0, 0.35, 0.74, 1],
            ease: [0.4, 0, 0.2, 1],
          },
        },
      },
      transition: { duration: 0.56 },
    };
  }, [swooshDelta]);

  const activeSpec = useMemo(() => {
    if (activeSpecId === 'f00-mac-swoosh') return macSwooshSpec;
    return FORM_SPECS.find((s) => s.id === activeSpecId) ?? null;
  }, [activeSpecId, macSwooshSpec]);

  const openModal = (id: string) => {
    setInputValue('');
    setActiveSpecId(id);
  };

  const openMacSwoosh = () => {
    const rect = swooshBtnRef.current?.getBoundingClientRect();
    if (rect) {
      setSwooshDelta({
        dx: rect.left + rect.width / 2 - window.innerWidth / 2,
        dy: rect.top + rect.height / 2 - window.innerHeight / 2,
      });
    }
    openModal('f00-mac-swoosh');
  };

  const closeModal = useCallback(
    (submittedValue?: string) => {
      if (!activeSpecId) return;
      const closedId = activeSpecId;
      setActiveSpecId(null);
      setRecords((prev) => {
        const current = prev[closedId] ?? { count: 0, lastTestedAt: 0 };
        return {
          ...prev,
          [closedId]: {
            count: current.count + 1,
            lastTestedAt: Date.now(),
            lastValue: submittedValue ?? current.lastValue,
          },
        };
      });
      onActionRecorded?.();
    },
    [activeSpecId, onActionRecorded],
  );

  useEffect(() => {
    if (!activeSpecId) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 90);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeSpecId, closeModal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    closeModal(inputValue.trim() || 'Submitted');
  };

  const openingSpecs = FORM_SPECS.slice(0, 10);
  const closingSpecs = FORM_SPECS.slice(10, 20);
  const macRec = records['f00-mac-swoosh'] ?? { count: 0, lastTestedAt: 0 };

  return (
    <div className="space-y-14">
      {/* Featured Top Section: Mac Style Magic Swoosh Open & Close */}
      <section aria-labelledby="mac-swoosh-heading">
        <div className="mb-4 flex items-baseline justify-between border-b border-zinc-200/70 pb-3 dark:border-zinc-800/70">
          <div className="flex items-baseline gap-3">
            <h2
              id="mac-swoosh-heading"
              className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
            >
              Featured · Mac Magic Swoosh
            </h2>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Genie funnel open from button &amp; swoosh back in on close
            </span>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-xs">
            <SpecimenFrame
              index="00"
              title="Mac Magic Swoosh"
              behaviorNote="Open & close genie effect"
              fireCount={macRec.count}
              lastFiredAt={macRec.lastTestedAt}
            >
              <motion.button
                ref={swooshBtnRef}
                type="button"
                onClick={openMacSwoosh}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 460, damping: 26 }}
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-zinc-900 px-6 text-sm font-medium text-white shadow-sm hover:bg-zinc-800 whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
              >
                <Wand2 className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" />
                <span>Launch Magic Swoosh</span>
              </motion.button>
            </SpecimenFrame>
          </div>
        </div>
      </section>

      {/* Section 1: 10 Opening Form Animations */}
      <section aria-labelledby="opening-forms-heading">
        <div className="mb-4 flex items-baseline justify-between border-b border-zinc-200/70 pb-3 dark:border-zinc-800/70">
          <div className="flex items-baseline gap-3">
            <h2
              id="opening-forms-heading"
              className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
            >
              01–10. Form Opening Animations
            </h2>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Click any trigger to inspect modal entrance
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2">
          {openingSpecs.map((spec, idx) => {
            const rec = records[spec.id] ?? { count: 0, lastTestedAt: 0 };
            const num = String(idx + 1).padStart(2, '0');
            return (
              <SpecimenFrame
                key={spec.id}
                index={num}
                title={spec.title}
                behaviorNote={spec.behaviorNote}
                fireCount={rec.count}
                lastFiredAt={rec.lastTestedAt}
              >
                <motion.button
                  type="button"
                  onClick={() => openModal(spec.id)}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="group inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-900 shadow-xs hover:border-zinc-300 hover:bg-zinc-50 whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
                >
                  <span>Open Modal</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-900 dark:group-hover:text-zinc-100" />
                </motion.button>
              </SpecimenFrame>
            );
          })}
        </div>
      </section>

      {/* Section 2: 10 Closing Form Animations */}
      <section aria-labelledby="closing-forms-heading">
        <div className="mb-4 flex items-baseline justify-between border-b border-zinc-200/70 pb-3 dark:border-zinc-800/70">
          <div className="flex items-baseline gap-3">
            <h2
              id="closing-forms-heading"
              className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
            >
              11–20. Form Closing Animations
            </h2>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Open the modal, then submit, press Esc, or close to watch exit
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2">
          {closingSpecs.map((spec, idx) => {
            const rec = records[spec.id] ?? { count: 0, lastTestedAt: 0 };
            const num = String(idx + 11).padStart(2, '0');
            return (
              <SpecimenFrame
                key={spec.id}
                index={num}
                title={spec.title}
                behaviorNote={spec.behaviorNote}
                fireCount={rec.count}
                lastFiredAt={rec.lastTestedAt}
              >
                <motion.button
                  type="button"
                  onClick={() => openModal(spec.id)}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="group inline-flex h-11 items-center gap-2 rounded-xl bg-zinc-900 px-5 text-sm font-medium text-white shadow-xs hover:bg-zinc-800 whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
                >
                  <span>Test Close</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white dark:text-zinc-500 dark:group-hover:text-zinc-950" />
                </motion.button>
              </SpecimenFrame>
            );
          })}
        </div>
      </section>

      {/* Animated Modal Portal */}
      <AnimatePresence mode="wait">
        {activeSpec && (
          <div
            key={activeSpec.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-form-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => closeModal()}
              className="fixed inset-0 bg-zinc-950/40 backdrop-blur-[2px] dark:bg-black/65"
            />

            {/* Optional 3D Perspective Container */}
            <div
              className="relative z-10 w-full max-w-md"
              style={
                activeSpec.usePerspective ? { perspective: 1100 } : undefined
              }
            >
              <motion.div
                variants={activeSpec.variants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={activeSpec.transition}
                style={
                  activeSpec.transformOrigin
                    ? { transformOrigin: activeSpec.transformOrigin }
                    : undefined
                }
                className="w-full rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
              >
                {/* Header row: quiet animation label + Close button */}
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span className="font-mono-tabular text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    {activeSpec.id === 'f00-mac-swoosh'
                      ? 'Open & Close'
                      : activeSpec.phase === 'opening'
                        ? 'Opening'
                        : 'Closing'}{' '}
                    · {activeSpec.title}
                  </span>

                  <button
                    type="button"
                    onClick={() => closeModal()}
                    aria-label="Close modal"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Form with Title, 1 Form Field, and Submit Button */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <motion.div
                    initial={
                      activeSpec.cascadeChildren
                        ? { opacity: 0, x: -16 }
                        : false
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      activeSpec.reverseExitChildren
                        ? { opacity: 0, y: -8, transition: { duration: 0.14 } }
                        : undefined
                    }
                    transition={{
                      delay: activeSpec.cascadeChildren ? 0.08 : 0,
                      duration: 0.24,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <h3
                      id="modal-form-title"
                      className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
                    >
                      {activeSpec.formTitle}
                    </h3>
                  </motion.div>

                  <motion.div
                    initial={
                      activeSpec.cascadeChildren
                        ? { opacity: 0, x: -16 }
                        : false
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      activeSpec.reverseExitChildren
                        ? {
                            opacity: 0,
                            y: -6,
                            transition: { duration: 0.14, delay: 0.03 },
                          }
                        : undefined
                    }
                    transition={{
                      delay: activeSpec.cascadeChildren ? 0.16 : 0,
                      duration: 0.24,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="space-y-2"
                  >
                    <label
                      htmlFor="modal-single-field"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      {activeSpec.fieldLabel}
                    </label>
                    <input
                      ref={inputRef}
                      id="modal-single-field"
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder={activeSpec.fieldPlaceholder}
                      className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-300 dark:focus:bg-zinc-950 transition-colors"
                    />
                  </motion.div>

                  <motion.div
                    initial={
                      activeSpec.cascadeChildren
                        ? { opacity: 0, y: 12 }
                        : false
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      activeSpec.reverseExitChildren
                        ? {
                            opacity: 0,
                            y: 6,
                            transition: { duration: 0.14, delay: 0.05 },
                          }
                        : undefined
                    }
                    transition={{
                      delay: activeSpec.cascadeChildren ? 0.24 : 0,
                      duration: 0.24,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex items-center justify-end gap-3 pt-1"
                  >
                    <button
                      type="button"
                      onClick={() => closeModal()}
                      className="h-10 rounded-xl px-4 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex h-10 items-center gap-2 rounded-xl bg-zinc-900 px-5 text-sm font-medium text-white hover:bg-zinc-800 active:scale-[0.98] dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900"
                    >
                      <Check className="h-4 w-4" />
                      <span>{activeSpec.submitLabel}</span>
                    </button>
                  </motion.div>
                </form>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
