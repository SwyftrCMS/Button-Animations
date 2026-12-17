import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Moon, RotateCcw, Sun } from 'lucide-react';
import { SpecimenFrame, type SpecimenProps } from './components/SpecimenFrame';
import {
  Btn01SpinToCheck,
  Btn02HoldToConfirm,
  Btn03SpringToggle,
  Btn04ExaggeratedShake,
  Btn05PaperPlaneLaunch,
  Btn06MagneticPull,
  Btn07LiquidCurtain,
  Btn08TactileKeycap,
  Btn09FuseCountdown,
  Btn10SplitShutter,
} from './components/ButtonsPartOne';
import {
  Btn11OrbitBeam,
  Btn12SlotRollText,
  Btn13ProgressMorph,
  Btn14ParticleBurst,
  Btn15JellySquish,
  Btn16DrawerUnfold,
  Btn17BiometricScan,
  Btn18CornerPeel,
  Btn19SonarRipple,
  Btn20ShredPurge,
} from './components/ButtonsPartTwo';
import { FormModalShowcase } from './components/FormModalShowcase';
import { ButtonVariationsShowcase } from './components/ButtonVariationsShowcase';

type ActivePage = 'buttons' | 'forms' | 'variations';

interface SpecimenItem {
  id: string;
  title: string;
  behaviorNote: string;
  Component: React.ComponentType<SpecimenProps>;
}

const SPECIMENS: SpecimenItem[] = [
  {
    id: '01',
    title: 'Spin Load to Check',
    behaviorNote: 'Stalls action · 1.2s',
    Component: Btn01SpinToCheck,
  },
  {
    id: '02',
    title: 'Hold to Confirm',
    behaviorNote: 'Press & hold · 1.2s',
    Component: Btn02HoldToConfirm,
  },
  {
    id: '03',
    title: 'Spring Physics Toggle',
    behaviorNote: 'Spring switch',
    Component: Btn03SpringToggle,
  },
  {
    id: '04',
    title: 'Exaggerated Shake',
    behaviorNote: 'Reject oscillation',
    Component: Btn04ExaggeratedShake,
  },
  {
    id: '05',
    title: 'Paper Plane Flight',
    behaviorNote: 'Stalls action · 0.8s',
    Component: Btn05PaperPlaneLaunch,
  },
  {
    id: '06',
    title: 'Elastic Magnetic Pull',
    behaviorNote: 'Cursor track + ripple',
    Component: Btn06MagneticPull,
  },
  {
    id: '07',
    title: 'Liquid Fill Curtain',
    behaviorNote: 'Sweeping fill',
    Component: Btn07LiquidCurtain,
  },
  {
    id: '08',
    title: '3D Tactile Keycap',
    behaviorNote: 'Mechanical travel',
    Component: Btn08TactileKeycap,
  },
  {
    id: '09',
    title: 'Fuse Countdown',
    behaviorNote: 'Stalls action · Cancelable',
    Component: Btn09FuseCountdown,
  },
  {
    id: '10',
    title: 'Split-Door Shutter',
    behaviorNote: 'Stalls action · 0.9s',
    Component: Btn10SplitShutter,
  },
  {
    id: '11',
    title: 'Orbiting Border Beam',
    behaviorNote: 'Conic halo + burst',
    Component: Btn11OrbitBeam,
  },
  {
    id: '12',
    title: 'Rolling Slot Text',
    behaviorNote: 'Vertical mask flip',
    Component: Btn12SlotRollText,
  },
  {
    id: '13',
    title: 'Progress Bar Morph',
    behaviorNote: 'Stalls action · 1.3s',
    Component: Btn13ProgressMorph,
  },
  {
    id: '14',
    title: 'Particle Burst',
    behaviorNote: 'Radial spark pop',
    Component: Btn14ParticleBurst,
  },
  {
    id: '15',
    title: 'Elastic Jelly Squish',
    behaviorNote: 'Squash & stretch',
    Component: Btn15JellySquish,
  },
  {
    id: '16',
    title: 'Expandable Drawer',
    behaviorNote: 'Spring unfold',
    Component: Btn16DrawerUnfold,
  },
  {
    id: '17',
    title: 'Biometric Scan',
    behaviorNote: 'Stalls action · 1.2s',
    Component: Btn17BiometricScan,
  },
  {
    id: '18',
    title: 'Origami Corner Peel',
    behaviorNote: 'Dog-ear fold',
    Component: Btn18CornerPeel,
  },
  {
    id: '19',
    title: 'Sonar Shockwave',
    behaviorNote: 'Concentric rings',
    Component: Btn19SonarRipple,
  },
  {
    id: '20',
    title: 'Shredder Purge',
    behaviorNote: 'Stalls action · 1.0s',
    Component: Btn20ShredPurge,
  },
];

interface FireRecord {
  count: number;
  lastFiredAt: number;
}

function getInitialPage(): ActivePage {
  if (typeof window === 'undefined') return 'buttons';
  if (window.location.hash === '#forms') return 'forms';
  if (window.location.hash === '#variations') return 'variations';
  return 'buttons';
}

export default function App() {
  const [page, setPage] = useState<ActivePage>(getInitialPage);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('kbl-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return false;
  });

  const [records, setRecords] = useState<Record<string, FireRecord>>({});
  const [formActionCount, setFormActionCount] = useState(0);
  const [formResetSignal, setFormResetSignal] = useState(0);
  const [variationActionCount, setVariationActionCount] = useState(0);
  const [variationResetSignal, setVariationResetSignal] = useState(0);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#forms') setPage('forms');
      else if (window.location.hash === '#variations') setPage('variations');
      else setPage('buttons');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      window.localStorage.setItem('kbl-theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('kbl-theme', 'light');
    }
  }, [darkMode]);

  const navigateTo = (target: ActivePage) => {
    setPage(target);
    window.history.replaceState(null, '', `#${target}`);
  };

  const handleAction = useCallback((id: string) => {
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
  }, []);

  const handleFormAction = useCallback(() => {
    setFormActionCount((c) => c + 1);
  }, []);

  const handleVariationAction = useCallback(() => {
    setVariationActionCount((c) => c + 1);
  }, []);

  const totalButtonActions = Object.values(records).reduce(
    (sum, item) => sum + item.count,
    0,
  );
  const activeCount =
    page === 'buttons'
      ? totalButtonActions
      : page === 'forms'
        ? formActionCount
        : variationActionCount;

  const resetCounts = () => {
    if (page === 'buttons') {
      setRecords({});
    } else if (page === 'forms') {
      setFormActionCount(0);
      setFormResetSignal((s) => s + 1);
    } else {
      setVariationActionCount(0);
      setVariationResetSignal((s) => s + 1);
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Simple Top Bar with Navigation Menu & Light/Dark Toggle */}
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-8 border-b border-zinc-200/70 px-6 py-4 dark:border-zinc-800/70">
        {/* Zone 1: Wordmark */}
        <a
          href="#buttons"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('buttons');
          }}
          className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0"
        >
          Kinetic Lab
        </a>

        {/* Zone 2: Simple Top Navigation Menu */}
        <nav aria-label="Primary navigation" className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => navigateTo('buttons')}
            aria-current={page === 'buttons' ? 'page' : undefined}
            className={`relative py-1.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100 rounded-sm ${
              page === 'buttons'
                ? 'text-zinc-900 dark:text-zinc-100'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            <span>Buttons (20)</span>
            {page === 'buttons' && (
              <motion.span
                layoutId="top-nav-underline"
                transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-zinc-900 dark:bg-zinc-100"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => navigateTo('forms')}
            aria-current={page === 'forms' ? 'page' : undefined}
            className={`relative py-1.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100 rounded-sm ${
              page === 'forms'
                ? 'text-zinc-900 dark:text-zinc-100'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            <span>Form Modals (20)</span>
            {page === 'forms' && (
              <motion.span
                layoutId="top-nav-underline"
                transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-zinc-900 dark:bg-zinc-100"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => navigateTo('variations')}
            aria-current={page === 'variations' ? 'page' : undefined}
            className={`relative py-1.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100 rounded-sm ${
              page === 'variations'
                ? 'text-zinc-900 dark:text-zinc-100'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            <span>Variations (15)</span>
            {page === 'variations' && (
              <motion.span
                layoutId="top-nav-underline"
                transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-zinc-900 dark:bg-zinc-100"
              />
            )}
          </button>
        </nav>

        {/* Zone 3: Reset & Small Light/Dark Toggle */}
        <div className="flex items-center gap-4 shrink-0">
          {activeCount > 0 && (
            <button
              type="button"
              onClick={resetCounts}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset ({activeCount})</span>
            </button>
          )}

          <div
            role="group"
            aria-label="Theme mode"
            className="relative inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <button
              type="button"
              onClick={() => setDarkMode(false)}
              aria-pressed={!darkMode}
              className={`relative z-10 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                !darkMode
                  ? 'text-zinc-900'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {!darkMode && (
                <motion.span
                  layoutId="theme-pill"
                  transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-md bg-white shadow-xs"
                />
              )}
              <Sun className="h-3.5 w-3.5" />
              <span>Light</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode(true)}
              aria-pressed={darkMode}
              className={`relative z-10 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                darkMode
                  ? 'text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              {darkMode && (
                <motion.span
                  layoutId="theme-pill"
                  transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-md bg-zinc-800 shadow-xs"
                />
              )}
              <Moon className="h-3.5 w-3.5" />
              <span>Dark</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {page === 'buttons' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">
            {SPECIMENS.map(({ id, title, behaviorNote, Component }) => {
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
        ) : page === 'forms' ? (
          <FormModalShowcase
            resetSignal={formResetSignal}
            onActionRecorded={handleFormAction}
          />
        ) : (
          <ButtonVariationsShowcase
            resetSignal={variationResetSignal}
            onActionRecorded={handleVariationAction}
          />
        )}
      </main>
    </div>
  );
}
