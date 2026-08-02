'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Check, Plus, Wallet, CircleDot, Calendar } from 'lucide-react';
import type { BuildStage, SavedBuild } from '@/lib/tuning';

type Props = {
  stagesWithBuilds: { stage: BuildStage; build: SavedBuild | null }[];
  onAddBuild: (stageId: string) => void;
};

export function BuildTimeline({ stagesWithBuilds, onAddBuild }: Props) {
  return (
    <div className="relative">
      <div className="absolute bottom-6 left-[19px] top-6 w-0.5 bg-white/10" />

      <div className="flex flex-col gap-5">
        {stagesWithBuilds.map(({ stage, build }, i) => (
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex gap-4"
          >
            <div className="relative z-10 mt-1">
              {build ? (
                <motion.div
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30"
                >
                  <Check className="h-5 w-5" />
                </motion.div>
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06] text-muted-foreground">
                  <CircleDot className="h-5 w-5" />
                </div>
              )}
            </div>

            <div className="flex-1 pb-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">{stage.label}</p>
                  <p className="text-[11px] text-muted-foreground">{stage.description}</p>
                </div>
                {!build && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onAddBuild(stage.id)}
                    className="glass flex h-8 w-8 items-center justify-center rounded-lg text-primary transition-colors hover:text-white"
                    aria-label={`${stage.label} hinzufügen`}
                  >
                    <Plus className="h-4 w-4" />
                  </motion.button>
                )}
              </div>

              <AnimatePresence>
                {build && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="glass mt-3 overflow-hidden rounded-2xl"
                  >
                    {build.photo && (
                      <div className="relative h-32 w-full overflow-hidden">
                        <div
                          className="absolute inset-0 bg-cover bg-center"
                          style={{ backgroundImage: `url(${build.photo})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115] via-transparent to-transparent" />
                        <div className="absolute bottom-2 right-3 flex items-center gap-1.5">
                          <span className="glass-strong flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium text-white/90">
                            <Calendar className="h-3 w-3" />
                            {build.date}
                          </span>
                        </div>
                      </div>
                    )}
                    <div className="p-4">
                      <div className="grid grid-cols-1 gap-2 text-xs">
                        <BuildRow label="Felgen" value={build.wheels} />
                        <BuildRow label="Tieferlegung" value={build.lowering} />
                        <BuildRow label="Lack" value={build.paint} />
                        <BuildRow label="Bodykit" value={build.bodykit} />
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                        <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                          <Wallet className="h-3.5 w-3.5 text-primary" />
                          Kosten
                        </span>
                        <span className="text-sm font-bold text-primary">{build.cost}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function BuildRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-2">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium text-white">{value}</span>
    </div>
  );
}
