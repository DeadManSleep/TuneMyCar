'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Sparkles, Check } from 'lucide-react';
import { BeforeAfterSlider } from '@/components/before-after-slider';
import { BuildAI } from '@/components/build-ai';
import { EditTab } from '@/components/editor/edit-tab';
import { BuildTimeline } from '@/components/build-timeline';
import { type Vehicle, vehicleName } from '@/lib/vehicles';
import {
  tuneCategories,
  buildResultToSaved,
  type BuildResult,
  type BuildStageId,
} from '@/lib/tuning';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { useBuilds } from '@/hooks/use-builds';

type TabId = 'edit' | 'ai' | 'timeline';

export default function TunePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [vehicles] = useLocalStorage<Vehicle[]>('tunemycar:vehicles', []);

  const vehicle = vehicles.find((v) => v.id === params.id);
  const [tab, setTab] = useState<TabId>('edit');
  const [aiOpen, setAiOpen] = useState(false);
  const [aiTargetStage, setAiTargetStage] = useState<BuildStageId>('stage1');

  const { stagesWithBuilds, saveBuildForStage } = useBuilds(vehicle?.id ?? '');

  if (!vehicle) {
    return (
      <main className="relative mx-auto flex min-h-[100dvh] w-full max-w-md flex-col items-center justify-center px-5 safe-top">
        <button
          onClick={() => router.push('/')}
          className="glass flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:text-white"
          aria-label="Zurück"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <p className="mt-6 text-sm text-muted-foreground">
          Fahrzeug wird geladen oder wurde nicht gefunden.
        </p>
      </main>
    );
  }

  const handleApply = (result: BuildResult) => {
    saveBuildForStage(aiTargetStage, {
      photo: vehicle.image,
      wheels: result.wheels,
      lowering: result.lowering,
      paint: result.paint,
      bodykit: result.bodykit,
      cost: result.totalCost,
    });
  };

  const openAIForStage = (stageId: string) => {
    setAiTargetStage(stageId as BuildStageId);
    setAiOpen(true);
  };

  return (
    <main className="relative mx-auto flex min-h-[100dvh] w-full max-w-md flex-col px-5 pb-12 pt-6 safe-top">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.push('/')}
          className="glass flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:text-white"
          aria-label="Zurück"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="text-center">
          <h1 className="text-base font-semibold text-white">Editor</h1>
          <p className="text-[11px] text-muted-foreground">{vehicleName(vehicle)}</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            setAiTargetStage('stage1');
            setAiOpen(true);
          }}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-primary/80 px-3.5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-primary/25"
        >
          <Sparkles className="h-4 w-4" />
          BuildAI
        </motion.button>
      </div>

      {/* Hero image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-5 h-52 w-full overflow-hidden rounded-2xl sm:h-60"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${vehicle.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115] via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 flex items-center gap-2">
          <span className="glass-strong flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Live-Tuning
          </span>
        </div>
      </motion.div>

      {/* Before / After slider */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <BeforeAfterSlider beforeImage={vehicle.image} afterImage={vehicle.image} />
      </motion.div>

      {/* Tabs */}
      <div className="mt-7 flex gap-1 rounded-xl bg-white/[0.04] p-1">
        <TabButton active={tab === 'edit'} onClick={() => setTab('edit')}>
          Bearbeiten
        </TabButton>
        <TabButton active={tab === 'ai'} onClick={() => setTab('ai')}>
          KI Vorschläge
        </TabButton>
        <TabButton active={tab === 'timeline'} onClick={() => setTab('timeline')}>
          Timeline
        </TabButton>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'edit' ? (
          <motion.div
            key="edit"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4"
          >
            <EditTab categories={tuneCategories} />
          </motion.div>
        ) : tab === 'ai' ? (
          <motion.div
            key="ai"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4"
          >
            <AISuggestions
              onOpen={() => {
                setAiTargetStage('stage1');
                setAiOpen(true);
              }}
            />
          </motion.div>
        ) : (
          <motion.div
            key="timeline"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5"
          >
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Build Timeline
            </h2>
            <BuildTimeline
              stagesWithBuilds={stagesWithBuilds}
              onAddBuild={openAIForStage}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <BuildAI
        open={aiOpen}
        onClose={() => setAiOpen(false)}
        vehicleName={vehicleName(vehicle)}
        onApply={handleApply}
      />
    </main>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative flex-1 rounded-lg py-2.5 text-xs font-medium transition-colors sm:text-sm ${
        active ? 'text-white' : 'text-muted-foreground'
      }`}
    >
      {active && (
        <motion.span
          layoutId="tab-active"
          className="absolute inset-0 rounded-lg bg-primary/15"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  );
}

function AISuggestions({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="glass flex flex-col items-center gap-4 rounded-2xl px-6 py-10 text-center"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
        <Sparkles className="h-7 w-7" />
      </div>
      <div>
        <p className="text-base font-semibold text-white">BuildAI starten</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Beantworte drei Fragen und erhalte einen kompletten Tuning-Vorschlag.
        </p>
      </div>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onOpen}
        className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25"
      >
        <Sparkles className="h-4 w-4" />
        BuildAI öffnen
      </motion.button>
    </motion.div>
  );
}
