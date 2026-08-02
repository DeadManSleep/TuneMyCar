'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  X,
  ChevronRight,
  Check,
  Circle,
  Gauge,
  PaintBucket,
  Car,
  Wallet,
  RotateCcw,
  ArrowLeft,
} from 'lucide-react';
import {
  tuningStyles,
  budgets,
  usages,
  generateBuildResult,
  type BuildAnswers,
  type BuildResult,
  type Budget,
  type TuningStyle,
  type Usage,
} from '@/lib/tuning';

type Props = {
  open: boolean;
  onClose: () => void;
  vehicleName: string;
  onApply?: (result: BuildResult) => void;
};

type Question = {
  key: 'style' | 'budget' | 'usage';
  title: string;
  subtitle: string;
  options: { id: string; label: string }[];
};

const questions: Question[] = [
  {
    key: 'style',
    title: 'Welcher Stil?',
    subtitle: 'Wähle deine Richtung',
    options: tuningStyles,
  },
  {
    key: 'budget',
    title: 'Budget?',
    subtitle: 'Wie viel möchtest du investieren?',
    options: budgets,
  },
  {
    key: 'usage',
    title: 'Nutzung?',
    subtitle: 'Wie wird das Auto genutzt?',
    options: usages,
  },
];

const resultRows: {
  icon: React.ReactNode;
  label: string;
  field: keyof Pick<BuildResult, 'wheels' | 'lowering' | 'paint' | 'bodykit'>;
}[] = [
  { icon: <Circle className="h-4 w-4" />, label: 'Felgen', field: 'wheels' },
  { icon: <Gauge className="h-4 w-4" />, label: 'Tieferlegung', field: 'lowering' },
  { icon: <PaintBucket className="h-4 w-4" />, label: 'Lack', field: 'paint' },
  { icon: <Car className="h-4 w-4" />, label: 'Bodykit', field: 'bodykit' },
];

export function BuildAI({ open, onClose, vehicleName, onApply }: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<BuildAnswers>({
    style: null,
    budget: null,
    usage: null,
  });
  const [result, setResult] = useState<BuildResult | null>(null);
  const [applied, setApplied] = useState(false);

  const reset = () => {
    setStep(0);
    setAnswers({ style: null, budget: null, usage: null });
    setResult(null);
    setApplied(false);
  };

  const handleClose = () => {
    onClose();
    setTimeout(reset, 300);
  };

  const pick = (key: keyof BuildAnswers, option: TuningStyle | Budget | Usage) => {
    const next = { ...answers, [key]: option } as BuildAnswers;
    setAnswers(next);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setTimeout(() => setResult(generateBuildResult(next)), 350);
    }
  };

  const handleApply = () => {
    if (!result) return;
    setApplied(true);
    onApply?.(result);
    setTimeout(handleClose, 900);
  };

  const current = questions[step];
  const isResult = result !== null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center"
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ y: '100%', opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.4 }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            className="glass-strong relative z-10 max-h-[88dvh] w-full max-w-md overflow-y-auto rounded-t-3xl p-6 pb-8 no-scrollbar sm:rounded-3xl"
          >
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">BuildAI</p>
                  <p className="text-[11px] text-muted-foreground">{vehicleName}</p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="glass flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:text-white"
                aria-label="Schließen"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              {!isResult ? (
                <motion.div
                  key={`step-${step}`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Progress */}
                  <div className="mb-5 flex gap-1.5">
                    {questions.map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-colors ${
                          i <= step ? 'bg-primary' : 'bg-white/10'
                        }`}
                      />
                    ))}
                  </div>

                  <h2 className="text-2xl font-bold tracking-tight text-white">
                    {current.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {current.subtitle}
                  </p>

                  <div className="mt-6 flex flex-col gap-2.5">
                    {current.options.map((opt, i) => {
                      const selected =
                        (answers[current.key as keyof BuildAnswers] as
                          | { id: string }
                          | null)?.id === opt.id;
                      return (
                        <motion.button
                          key={opt.id}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.35,
                            delay: 0.05 + i * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => pick(current.key, opt as TuningStyle | Budget | Usage)}
                          className={`glass flex items-center justify-between rounded-2xl px-5 py-4 text-left transition-colors ${
                            selected ? 'ring-1 ring-primary/60' : ''
                          }`}
                        >
                          <span className="text-base font-medium text-white">
                            {opt.label}
                          </span>
                          {selected ? (
                            <Check className="h-5 w-5 text-primary" />
                          ) : (
                            <ChevronRight className="h-5 w-5 text-muted-foreground" />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>

                  {step > 0 && (
                    <button
                      onClick={() => setStep(step - 1)}
                      className="mt-5 flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Zurück
                    </button>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mb-4 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Dein Build
                    </p>
                  </div>

                  <h2 className="text-3xl font-bold tracking-tight text-white">
                    {result!.styleName}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {result!.description}
                  </p>

                  <div className="mt-6 flex flex-col gap-3">
                    {resultRows.map((row, i) => (
                      <ResultRow
                        key={row.field}
                        icon={row.icon}
                        label={row.label}
                        value={result![row.field]}
                        index={i}
                      />
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                    className="glass mt-5 flex items-center justify-between rounded-2xl px-5 py-4"
                  >
                    <div className="flex items-center gap-2.5">
                      <Wallet className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium text-white">
                        Geschätzte Gesamtkosten
                      </span>
                    </div>
                    <span className="text-xl font-bold text-primary">
                      {result!.totalCost}
                    </span>
                  </motion.div>

                  <div className="mt-6 flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleApply}
                      disabled={applied}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all disabled:opacity-60"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {applied ? (
                          <motion.span
                            key="applied"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex items-center gap-2"
                          >
                            <Check className="h-4 w-4" />
                            Angewendet
                          </motion.span>
                        ) : (
                          <motion.span
                            key="apply"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center gap-2"
                          >
                            Auf Fahrzeug anwenden
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={reset}
                      className="glass flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-medium text-muted-foreground transition-colors hover:text-white"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Neu
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ResultRow({
  icon,
  label,
  value,
  index = 0,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.1 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="glass flex items-start gap-3 rounded-2xl px-4 py-3.5"
    >
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
        {icon}
      </div>
      <div>
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <p className="mt-0.5 text-sm font-medium text-white">{value}</p>
      </div>
    </motion.div>
  );
}


