'use client';

import { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Search,
  Camera,
  ImagePlus,
  Check,
  ChevronRight,
  Zap,
  Fuel,
  Calendar,
  Car,
  Loader2,
  Layers,
} from 'lucide-react';
import {
  wizardBrands,
  popularBrands,
  brandLogo,
  yearRange,
  type WizardBrand,
  type WizardModel,
  type WizardGeneration,
  type WizardEngine,
} from '@/lib/vehicle-wizard-data';
import type { Vehicle } from '@/lib/vehicles';

type Props = {
  onComplete: (vehicle: Vehicle) => void;
  onBack: () => void;
};

type Step = 1 | 2 | 3 | 4 | 5 | 6;

const titles: Record<Step, string> = {
  1: 'Marke auswählen',
  2: 'Modell auswählen',
  3: 'Baureihe auswählen',
  4: 'Motor auswählen',
  5: 'Fahrzeugfoto',
  6: 'Zusammenfassung',
};

export function ManualWizard({ onComplete, onBack }: Props) {
  const [step, setStep] = useState<Step>(1);
  const [brand, setBrand] = useState<WizardBrand | null>(null);
  const [model, setModel] = useState<WizardModel | null>(null);
  const [gen, setGen] = useState<WizardGeneration | null>(null);
  const [engine, setEngine] = useState<WizardEngine | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);

  const handleFinish = (image: string) => {
    if (!brand || !model || !gen || !engine) return;
    const year = gen.yearTo ?? new Date().getFullYear();
    onComplete({
      id: crypto.randomUUID(),
      brand: brand.name,
      model: model.name,
      year,
      engine: engine.name,
      color: '',
      power: `${engine.power} PS`,
      licensePlate: '',
      image,
    });
  };

  const goToConfirm = () => setStep(6);

  const handleBack = () => {
    if (step === 1) onBack();
    else setStep((s) => (s - 1) as Step);
  };

  return (
    <div className="flex flex-1 flex-col">
      <WizardHeader
        title={titles[step]}
        step={step}
        onBack={handleBack}
      />

      <AnimatePresence mode="wait" custom={step}>
        <motion.div
          key={step}
          custom={step}
          variants={stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="mt-5 flex-1"
        >
          {step === 1 && (
            <BrandStep
              onPick={(b) => {
                setBrand(b);
                setModel(null);
                setGen(null);
                setEngine(null);
                setStep(2);
              }}
            />
          )}
          {step === 2 && brand && (
            <ModelStep
              brand={brand}
              onPick={(m) => {
                setModel(m);
                setGen(null);
                setEngine(null);
                setStep(3);
              }}
            />
          )}
          {step === 3 && brand && model && (
            <GenerationStep
              brand={brand}
              model={model}
              onPick={(g) => {
                setGen(g);
                if (g.engines.length === 1) {
                  setEngine(g.engines[0]);
                  setStep(5);
                } else {
                  setEngine(null);
                  setStep(4);
                }
              }}
            />
          )}
          {step === 4 && brand && model && gen && (
            <EngineStep
              gen={gen}
              onPick={(e) => {
                setEngine(e);
                setStep(5);
              }}
            />
          )}
          {step === 5 && (
            <PhotoStep
              photo={photo}
              onPhoto={setPhoto}
              onConfirm={goToConfirm}
              onSkip={goToConfirm}
              label={
                brand && model && gen && engine
                  ? `${brand.name} ${model.name} ${gen.code}`
                  : ''
              }
            />
          )}
          {step === 6 && brand && model && gen && engine && (
            <ConfirmStep
              brand={brand}
              model={model}
              gen={gen}
              engine={engine}
              photo={photo}
              onSave={() => handleFinish(photo ?? '')}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const stepVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 3 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 3 ? -40 : 40 }),
};

/* ── Header with progress ──────────────────────────────── */

function WizardHeader({
  title,
  step,
  onBack,
}: {
  title: string;
  step: Step;
  onBack: () => void;
}) {
  return (
    <div className="pt-2">
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="glass flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:text-white"
          aria-label="Zurück"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-xl font-semibold text-white">{title}</h1>
      </div>

      <div className="mt-4 flex gap-1.5">
        {[1, 2, 3, 4, 5, 6].map((s) => (
          <div
            key={s}
            className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"
          >
            <motion.div
              initial={false}
              animate={{
                scaleX: s <= step ? 1 : 0,
              }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="h-full rounded-full bg-primary"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Reusable search field ─────────────────────────────── */

function SearchField({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div className="glass flex items-center gap-2.5 rounded-2xl px-4 py-3.5">
      <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus
        className="w-full bg-transparent text-base text-white placeholder:text-muted-foreground/60 outline-none"
      />
    </div>
  );
}

/* ── Reusable list row ─────────────────────────────────── */

function ListRow({
  onClick,
  children,
  showChevron = true,
  delay = 0,
}: {
  onClick: () => void;
  children: React.ReactNode;
  showChevron?: boolean;
  delay?: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.985 }}
      onClick={onClick}
      className="glass flex w-full items-center gap-3.5 rounded-2xl px-4 py-4 text-left transition-colors hover:border-primary/30"
    >
      {children}
      {showChevron && (
        <ChevronRight className="ml-auto h-5 w-5 shrink-0 text-muted-foreground" />
      )}
    </motion.button>
  );
}

/* ── STEP 1: Brand ─────────────────────────────────────── */

function BrandStep({ onPick }: { onPick: (b: WizardBrand) => void }) {
  const [query, setQuery] = useState('');

  const allBrands = useMemo(() => {
    const sorted = [...wizardBrands].sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allBrands;
    return allBrands.filter((b) => b.name.toLowerCase().includes(q));
  }, [allBrands, query]);

  const popular = useMemo(() => {
    if (query.trim()) return [];
    return popularBrands
      .map((name) => wizardBrands.find((b) => b.name === name))
      .filter((b): b is WizardBrand => Boolean(b));
  }, [query]);

  return (
    <div className="flex flex-col gap-4">
      <SearchField
        value={query}
        onChange={setQuery}
        placeholder="Marke suchen…"
      />

      {popular.length > 0 && (
        <div>
          <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Beliebte Marken
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {popular.map((b, i) => (
              <motion.button
                key={b.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onPick(b)}
                className="glass flex items-center gap-3 rounded-2xl px-3.5 py-3.5 text-left transition-colors hover:border-primary/30"
              >
                <BrandLogo name={b.name} />
                <span className="text-sm font-semibold text-white">{b.name}</span>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      <div>
        {popular.length > 0 && (
          <p className="mb-2 mt-2 px-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Alle Marken
          </p>
        )}
        <div className="flex flex-col gap-2">
          {filtered.map((b, i) => (
            <ListRow
              key={b.name}
              onClick={() => onPick(b)}
              delay={Math.min(i * 0.03, 0.3)}
            >
              <BrandLogo name={b.name} />
              <span className="text-[15px] font-medium text-white">{b.name}</span>
            </ListRow>
          ))}
          {filtered.length === 0 && <EmptyState text="Keine Marke gefunden." />}
        </div>
      </div>
    </div>
  );
}

function BrandLogo({ name }: { name: string }) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (error) {
    return (
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-sm font-bold text-primary">
        {name.charAt(0)}
      </div>
    );
  }

  return (
    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/[0.06]">
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-white/[0.04]" />
      )}
      <img
        src={brandLogo(name)}
        alt={name}
        className="h-7 w-7 object-contain"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
      />
    </div>
  );
}

/* ── STEP 2: Model ─────────────────────────────────────── */

function ModelStep({
  brand,
  onPick,
}: {
  brand: WizardBrand;
  onPick: (m: WizardModel) => void;
}) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return brand.models;
    return brand.models.filter((m) => m.name.toLowerCase().includes(q));
  }, [brand, query]);

  return (
    <div className="flex flex-col gap-4">
      <SearchField
        value={query}
        onChange={setQuery}
        placeholder="Modell suchen…"
      />

      <div className="flex flex-col gap-2">
        {filtered.map((m, i) => (
          <ListRow
            key={m.name}
            onClick={() => onPick(m)}
            delay={Math.min(i * 0.04, 0.3)}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Car className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="text-[15px] font-medium text-white">{m.name}</p>
              <p className="text-xs text-muted-foreground">
                {m.generations.length} Baureihen
              </p>
            </div>
          </ListRow>
        ))}
        {filtered.length === 0 && <EmptyState text="Kein Modell gefunden." />}
      </div>
    </div>
  );
}

/* ── STEP 3: Generation ────────────────────────────────── */

function GenerationStep({
  brand,
  model,
  onPick,
}: {
  brand: WizardBrand;
  model: WizardModel;
  onPick: (g: WizardGeneration) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="mb-1 flex items-center gap-2.5 px-1">
        <BrandLogo name={brand.name} />
        <div>
          <p className="text-sm font-semibold text-white">{brand.name} {model.name}</p>
          <p className="text-xs text-muted-foreground">{model.generations.length} Baureihen verfügbar</p>
        </div>
      </div>

      {model.generations.map((g, i) => (
        <ListRow
          key={g.code}
          onClick={() => onPick(g)}
          delay={Math.min(i * 0.04, 0.3)}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <Calendar className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="text-[15px] font-medium text-white">{g.code}</p>
              {g.facelift && (
                <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-semibold text-primary">
                  Facelift
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground">{yearRange(g)}</p>
          </div>
        </ListRow>
      ))}
    </div>
  );
}

/* ── STEP 4: Engine ────────────────────────────────────── */

function EngineStep({
  gen,
  onPick,
}: {
  gen: WizardGeneration;
  onPick: (e: WizardEngine) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="mb-1 px-1">
        <p className="text-xs text-muted-foreground">
          {gen.engines.length} Motoren verfügbar
        </p>
      </div>

      {gen.engines.map((e, i) => (
        <motion.button
          key={`${e.name}-${e.power}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          whileTap={{ scale: 0.985 }}
          onClick={() => onPick(e)}
          className="glass flex w-full items-center gap-3.5 rounded-2xl px-4 py-4 text-left transition-colors hover:border-primary/30"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <Zap className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="text-[15px] font-semibold text-white">{e.name}</p>
            <div className="mt-0.5 flex items-center gap-2">
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Zap className="h-3 w-3" />
                {e.power} PS
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Fuel className="h-3 w-3" />
                {e.fuelType}
              </span>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" />
        </motion.button>
      ))}
    </div>
  );
}

/* ── STEP 5: Photo ─────────────────────────────────────── */

function PhotoStep({
  photo,
  onPhoto,
  onConfirm,
  onSkip,
  label,
}: {
  photo: string | null;
  onPhoto: (p: string) => void;
  onConfirm: () => void;
  onSkip: () => void;
  label: string;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const [sheet, setSheet] = useState(false);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onPhoto(reader.result as string);
      setSheet(false);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="flex flex-col gap-4">
      {label && (
        <p className="text-center text-sm text-muted-foreground">{label}</p>
      )}

      <div className="glass overflow-hidden rounded-2xl p-5">
        <div className="relative h-56 w-full overflow-hidden rounded-xl">
          {photo ? (
            <>
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${photo})` }}
              />
              <button
                onClick={() => setSheet(true)}
                className="glass-strong absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-full text-white"
                aria-label="Foto ändern"
              >
                <Camera className="h-4 w-4" />
              </button>
            </>
          ) : (
            <button
              onClick={() => setSheet(true)}
              className="flex absolute inset-0 h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-white/15 bg-white/[0.03] text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Camera className="h-8 w-8" />
              <span className="text-sm font-medium">Foto hinzufügen</span>
            </button>
          )}
        </div>

        <div className="mt-4 flex gap-2.5">
          <SecondaryButton
            className="flex-1"
            onClick={() => cameraRef.current?.click()}
            icon={<Camera className="h-4 w-4" />}
            label="Kamera"
          />
          <SecondaryButton
            className="flex-1"
            onClick={() => fileRef.current?.click()}
            icon={<ImagePlus className="h-4 w-4" />}
            label="Galerie"
          />
        </div>

        <PrimaryButton
          className="mt-3"
          onClick={onConfirm}
          icon={<Check className="h-4 w-4" />}
          label="Fahrzeug speichern"
        />
        <button
          onClick={onSkip}
          className="mt-2.5 w-full text-center text-sm font-medium text-muted-foreground transition-colors hover:text-white"
        >
          Später
        </button>
      </div>

      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
      <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFile} />

      <AnimatePresence>
        {sheet && (
          <PhotoSheet
            onCamera={() => {
              setSheet(false);
              setTimeout(() => cameraRef.current?.click(), 250);
            }}
            onGallery={() => {
              setSheet(false);
              setTimeout(() => fileRef.current?.click(), 250);
            }}
            onClose={() => setSheet(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Shared components ─────────────────────────────────── */

function PrimaryButton({
  onClick,
  icon,
  label,
  className = '',
}: {
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all ${className}`}
    >
      {icon}
      {label}
    </motion.button>
  );
}

function SecondaryButton({
  onClick,
  icon,
  label,
  className = '',
}: {
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] py-3.5 text-sm font-medium text-white/80 transition-colors hover:text-white ${className}`}
    >
      {icon}
      {label}
    </motion.button>
  );
}

function PhotoSheet({
  onCamera,
  onGallery,
  onClose,
}: {
  onCamera: () => void;
  onGallery: () => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[60] flex items-end justify-center"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        className="glass-strong relative mx-3 mb-3 w-full max-w-md overflow-hidden rounded-2xl"
      >
        <div className="flex justify-center pb-1.5 pt-2">
          <span className="h-1 w-10 rounded-full bg-white/20" />
        </div>
        <SheetItem icon={<Camera className="h-5 w-5" />} label="Kamera" onClick={onCamera} />
        <SheetItem icon={<ImagePlus className="h-5 w-5" />} label="Galerie" onClick={onGallery} />
        <div className="h-px w-full bg-white/10" />
        <SheetItem label="Abbrechen" cancel onClick={onClose} />
      </motion.div>
    </motion.div>
  );
}

function SheetItem({
  icon,
  label,
  onClick,
  cancel,
}: {
  icon?: React.ReactNode;
  label: string;
  onClick: () => void;
  cancel?: boolean;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`flex w-full items-center gap-3 px-5 py-4 text-left text-[15px] font-medium transition-colors hover:bg-white/[0.04] ${
        cancel ? 'text-white/70' : 'text-white'
      }`}
    >
      {icon && <span className="text-primary">{icon}</span>}
      {label}
    </motion.button>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="glass flex flex-col items-center gap-2 rounded-2xl py-10 text-center">
      <Search className="h-6 w-6 text-muted-foreground" />
      <p className="text-sm text-muted-foreground">{text}</p>
    </div>
  );
}

/* ── STEP 6: Confirmation ─────────────────────────────── */

function ConfirmStep({
  brand,
  model,
  gen,
  engine,
  photo,
  onSave,
}: {
  brand: WizardBrand;
  model: WizardModel;
  gen: WizardGeneration;
  engine: WizardEngine;
  photo: string | null;
  onSave: () => void;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-5"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 18 }}
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary"
        >
          <Check className="h-7 w-7" />
        </motion.div>
        <h2 className="mt-3 text-lg font-semibold text-white">Fast geschafft</h2>
        <p className="text-sm text-muted-foreground">
          Überprüfe deine Eingaben und speichere das Fahrzeug.
        </p>
      </div>

      <div className="glass overflow-hidden rounded-2xl">
        <div className="flex items-center gap-4 border-b border-white/10 p-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/[0.04]">
            {photo ? (
              <img
                src={photo}
                alt="Fahrzeug"
                className="h-full w-full object-cover"
              />
            ) : (
              <Car className="h-7 w-7 text-muted-foreground" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold text-white">
              {brand.name} {model.name}
            </p>
            <p className="text-sm text-muted-foreground">
              {gen.code} · {yearRange(gen)}
            </p>
          </div>
        </div>

        <ConfirmRow
          icon={<Car className="h-4 w-4" />}
          label="Marke"
          value={brand.name}
          delay={0.05}
        />
        <ConfirmRow
          icon={<Layers className="h-4 w-4" />}
          label="Modell"
          value={model.name}
          delay={0.1}
        />
        <ConfirmRow
          icon={<Calendar className="h-4 w-4" />}
          label="Baureihe"
          value={`${gen.code} (${yearRange(gen)})`}
          delay={0.15}
        />
        <ConfirmRow
          icon={<Zap className="h-4 w-4" />}
          label="Motor"
          value={`${engine.name} · ${engine.power} PS`}
          delay={0.2}
        />
        <ConfirmRow
          icon={<Fuel className="h-4 w-4" />}
          label="Kraftstoff"
          value={engine.fuelType}
          delay={0.25}
          last
        />
      </div>

      <motion.button
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        whileTap={{ scale: 0.98 }}
        onClick={onSave}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-base font-semibold text-white shadow-lg shadow-primary/30 transition-colors hover:bg-primary/90"
      >
        <Check className="h-5 w-5" />
        Fahrzeug speichern
      </motion.button>
    </motion.section>
  );
}

function ConfirmRow({
  icon,
  label,
  value,
  delay = 0,
  last = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  delay?: number;
  last?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center gap-3 px-5 py-3.5 ${last ? '' : 'border-b border-white/[0.06]'}`}
    >
      <span className="text-muted-foreground">{icon}</span>
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      <span className="ml-auto text-sm font-medium text-white">{value}</span>
    </motion.div>
  );
}
