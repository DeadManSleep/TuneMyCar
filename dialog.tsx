'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Wrench } from 'lucide-react';
import type { TuneCategory } from '@/lib/tuning';

type Props = {
  categories: TuneCategory[];
};

export function EditTab({ categories }: Props) {
  const [active, setActive] = useState<TuneCategory | null>(null);

  if (active) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="glass rounded-2xl p-6"
        >
          <div className="flex items-center justify-between">
            <button
              onClick={() => setActive(null)}
              className="glass flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:text-white"
              aria-label="Zurück"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <h3 className="text-base font-semibold text-white">{active.label}</h3>
            <div className="h-9 w-9" />
          </div>

          <div
            className={`mt-6 flex h-32 items-center justify-center rounded-2xl bg-gradient-to-br ${active.accent}`}
          >
            <active.icon className="h-12 w-12 text-white/80" />
          </div>

          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            {active.description}
          </p>

          <div className="glass mt-5 rounded-xl px-4 py-5 text-center">
            <p className="text-sm font-medium text-white">Konfiguration folgt</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Hier entsteht der Editor für {active.label}. Bleib dran — kommt in der
              nächsten Version.
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <section>
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Tuning-Kategorien
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {categories.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActive(cat)}
              className="glass relative flex flex-col items-start gap-3 overflow-hidden rounded-2xl p-4 text-left"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${cat.accent}`}
              >
                <Icon className="h-6 w-6 text-white/90" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{cat.label}</p>
                <p className="text-[11px] text-muted-foreground">Tippen zum Bearbeiten</p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
