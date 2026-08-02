'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Camera,
  Check,
  ImagePlus,
  ChevronDown,
  Search,
  Lock,
  Star,
  HelpCircle,
  ScanLine,
  Keyboard,
  Loader2,
  Fuel,
  Calendar,
  Gauge,
  Zap,
  RefreshCw,
  SearchX,
  Car,
  Layers,
  Send,
} from 'lucide-react';
import { type Vehicle } from '@/lib/vehicles';
import {
  lookupVehicle,
  vehicleFromLookup,
  yearsLabel,
  type VehicleLookupResult,
} from '@/lib/hsn-tsn';
import { ManualWizard } from '@/components/manual-wizard';

type Props = {
  onSave: (vehicle: Vehicle) => void;
  initialVehicle?: Vehicle | null;
};

type Step =
  | 'method'
  | 'hsn'
  | 'found'
  | 'notfound'
  | 'photo'
  | 'manual'
  | 'scan'
  | 'help'
  | 'saving';

type PendingVehicle = {
  result: VehicleLookupResult;
  source: 'lookup';
} | {
  manual: Vehicle;
  source: 'manual';
};

export function AddVehicle({ onSave, initialVehicle }: Props) {
  const router = useRouter();
  const editing = Boolean(initialVehicle);
  const [step, setStep] = useState<Step>(editing ? 'manual' : 'method');
  const [foundResult, setFoundResult] = useState<VehicleLookupResult | null>(null);
  const [pending, setPending] = useState<PendingVehicle | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);

  const goToPhoto = (p: PendingVehicle) => {
    setPending(p);
    setPhoto(null);
    setStep('photo');
  };

  const finishSaving = (image: string) => {
    if (!pending) return;
    const id = initialVehicle?.id ?? crypto.randomUUID();
    if (pending.source === 'lookup') {
      onSave(vehicleFromLookup(pending.result, id, image));
    } else {
      onSave({ ...pending.manual, id, image });
    }
    setStep('saving');
    setTimeout(() => router.push('/'), 900);
  };

  return (
    <main className="relative mx-auto flex min-h-[100dvh] w-full max-w-md flex-col px-5 pb-28 pt-6 safe-top">
      <Header
        title={titleFor(step, editing)}
        onBack={() => {
          if (step === 'method' || editing || step === 'saving') router.push('/');
          else if (step === 'photo') setStep(pending?.source === 'lookup' ? 'found' : 'manual');
          else setStep('method');
        }}
      />

      <AnimatePresence mode="wait">
        {step === 'method' && (
          <MethodSelect key="method" onPick={(s) => setStep(s)} />
        )}
        {step === 'hsn' && (
          <HsnTsnForm
            key="hsn"
            onFound={(r) => {
              setFoundResult(r);
              setStep('found');
            }}
            onNotFound={() => setStep('notfound')}
            onBack={() => setStep('method')}
          />
        )}
        {step === 'found' && foundResult && (
          <FoundCard
            key="found"
            result={foundResult}
            onConfirm={() =>
              goToPhoto({ result: foundResult, source: 'lookup' })
            }
            onOther={() => setStep('hsn')}
          />
        )}
        {step === 'notfound' && (
          <NotFoundCard
            key="notfound"
            onManual={() => setStep('manual')}
            onSend={() => setStep('manual')}
          />
        )}
        {step === 'photo' && pending && (
          <PhotoStep
            key="photo"
            photo={photo}
            onPhoto={setPhoto}
            onConfirm={() => finishSaving(photo ?? '')}
            vehicleLabel={
              pending.source === 'lookup'
                ? `${pending.result.brand} ${pending.result.model}`
                : `${pending.manual.brand} ${pending.manual.model}`
            }
          />
        )}
        {step === 'saving' && <SavingCard key="saving" />}
        {step === 'manual' && (
          <ManualWizard
            key="manual"
            onComplete={(v) => {
              onSave(
                initialVehicle
                  ? { ...v, id: initialVehicle.id }
                  : v,
              );
              setStep('saving');
              setTimeout(() => router.push('/'), 900);
            }}
            onBack={() => setStep('method')}
          />
        )}
        {step === 'scan' && <ScanPlaceholder key="scan" />}
        {step === 'help' && <HelpScreen key="help" />}
      </AnimatePresence>

      {step === 'method' && (
        <HelpLink onClick={() => setStep('help')} />
      )}
    </main>
  );
}

function titleFor(step: Step, editing: boolean): string {
  if (editing) return 'Fahrzeug bearbeiten';
  switch (step) {
    case 'method': return 'Fahrzeug hinzufügen';
    case 'hsn': return 'HSN / TSN';
    case 'found': return 'Fahrzeug erkannt';
    case 'notfound': return 'Nicht gefunden';
    case 'photo': return 'Fahrzeugfoto';
    case 'manual': return 'Manuell';
    case 'scan': return 'Fahrzeugschein';
    case 'help': return 'HSN & TSN';
    case 'saving': return 'Speichern';
  }
}

function Header({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <div className="flex items-center justify-between">
      <button
        onClick={onBack}
        className="glass flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:text-white"
        aria-label="Zurück"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      <h1 className="text-lg font-semibold text-white">{title}</h1>
      <div className="h-10 w-10" />
    </div>
  );
}

function HelpLink({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      onClick={onClick}
      className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
    >
      <HelpCircle className="h-4 w-4" />
      Wo finde ich HSN und TSN?
    </motion.button>
  );
}

/* ── Method select ─────────────────────────────────────── */

function MethodSelect({ onPick }: { onPick: (s: Step) => void }) {
  const methods: {
    id: Step;
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    badge?: string;
    locked?: boolean;
  }[] = [
    {
      id: 'hsn',
      icon: <Search className="h-6 w-6" />,
      title: 'HSN / TSN',
      subtitle: 'Schnell und automatisch',
      badge: 'Empfohlen',
    },
    {
      id: 'manual',
      icon: <Keyboard className="h-6 w-6" />,
      title: 'Manuell auswählen',
      subtitle: 'Marke, Modell & Jahr selbst eingeben',
    },
    {
      id: 'scan',
      icon: <ScanLine className="h-6 w-6" />,
      title: 'Fahrzeugschein scannen',
      subtitle: 'Demnächst verfügbar',
      locked: true,
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="mt-8"
    >
      <p className="mb-5 text-center text-base font-medium text-white/90">
        Wie möchtest du dein Fahrzeug hinzufügen?
      </p>
      <div className="flex flex-col gap-3">
        {methods.map((m, i) => (
          <motion.button
            key={m.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.1 + i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => !m.locked && onPick(m.id)}
            className={`glass relative overflow-hidden rounded-2xl p-5 text-left transition-colors ${
              m.locked ? 'opacity-60' : 'hover:border-primary/30'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                {m.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-semibold text-white">{m.title}</h3>
                  {m.badge && (
                    <span className="flex items-center gap-0.5 rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-semibold text-primary">
                      <Star className="h-2.5 w-2.5 fill-primary" />
                      {m.badge}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{m.subtitle}</p>
              </div>
              {m.locked ? (
                <Lock className="h-5 w-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="h-5 w-5 -rotate-90 text-muted-foreground" />
              )}
            </div>
          </motion.button>
        ))}
      </div>
    </motion.section>
  );
}

/* ── HSN / TSN form ─────────────────────────────────────── */

function HsnTsnForm({
  onFound,
  onNotFound,
  onBack,
}: {
  onFound: (r: VehicleLookupResult) => void;
  onNotFound: () => void;
  onBack: () => void;
}) {
  const [hsn, setHsn] = useState('');
  const [tsn, setTsn] = useState('');
  const [loading, setLoading] = useState(false);

  const canSearch = hsn.trim().length >= 3 && tsn.trim().length >= 3;

  const handleSearch = async () => {
    if (!canSearch) return;
    setLoading(true);
    const result = await lookupVehicle(hsn, tsn);
    setLoading(false);
    if (result) onFound(result);
    else onNotFound();
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="glass mt-6 rounded-2xl p-5"
    >
      <div className="flex flex-col gap-4">
        <Field
          label="HSN (Herstellerschlüsselnummer)"
          value={hsn}
          onChange={setHsn}
          placeholder="z. B. 0608"
          maxLength={4}
        />
        <Field
          label="TSN (Typschlüsselnummer)"
          value={tsn}
          onChange={setTsn}
          placeholder="z. B. 854"
          maxLength={4}
        />
      </div>

      <PrimaryButton
        className="mt-6"
        onClick={handleSearch}
        disabled={!canSearch || loading}
        icon={loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
        label={loading ? 'Suche läuft…' : 'Fahrzeug finden'}
      />
    </motion.section>
  );
}

/* ── Found card ─────────────────────────────────────────── */

function FoundCard({
  result,
  onConfirm,
  onOther,
}: {
  result: VehicleLookupResult;
  onConfirm: () => void;
  onOther: () => void;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="glass mt-6 overflow-hidden rounded-2xl"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
        className="flex flex-col items-center gap-2 border-b border-white/10 py-6"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500/20 text-green-400">
          <Check className="h-7 w-7" />
        </div>
        <p className="text-lg font-semibold text-white">Fahrzeug erkannt</p>
      </motion.div>

      <div className="p-5">
        <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl bg-white/[0.03]">
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <Car className="h-12 w-12 opacity-40" />
            <span className="text-xs">Fahrzeugbild</span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <Spec icon={<Car className="h-3.5 w-3.5" />} label="Marke" value={result.brand} />
          <Spec icon={<Car className="h-3.5 w-3.5" />} label="Modell" value={result.model} />
          <Spec icon={<Layers className="h-3.5 w-3.5" />} label="Generation" value={result.generation} />
          <Spec icon={<Gauge className="h-3.5 w-3.5" />} label="Motor" value={result.engine} />
          <Spec icon={<Zap className="h-3.5 w-3.5" />} label="Leistung" value={`${result.horsepower} PS`} />
          <Spec icon={<Fuel className="h-3.5 w-3.5" />} label="Kraftstoff" value={result.fuelType} />
          <div className="col-span-2">
            <Spec icon={<Calendar className="h-3.5 w-3.5" />} label="Baujahr" value={yearsLabel(result)} />
          </div>
        </div>

        <PrimaryButton
          className="mt-6"
          onClick={onConfirm}
          icon={<Check className="h-4 w-4" />}
          label="Dieses Fahrzeug übernehmen"
        />
        <SecondaryButton
          className="mt-2.5"
          onClick={onOther}
          icon={<RefreshCw className="h-4 w-4" />}
          label="Anderes Fahrzeug"
        />
      </div>
    </motion.section>
  );
}

/* ── Not found card ─────────────────────────────────────── */

function NotFoundCard({
  onManual,
  onSend,
}: {
  onManual: () => void;
  onSend: () => void;
}) {
  const [sent, setSent] = useState(false);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="glass mt-6 flex flex-col items-center justify-center gap-4 rounded-2xl py-12 text-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-primary"
      >
        <SearchX className="h-8 w-8" />
      </motion.div>
      <div className="px-6">
        <p className="text-base font-semibold text-white">
          Dieses Fahrzeug wurde noch nicht gefunden.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Du kannst dein Fahrzeug trotzdem manuell hinzufügen.
        </p>
      </div>

      <div className="mt-2 flex w-full flex-col gap-2.5">
        <PrimaryButton
          onClick={onManual}
          icon={<Keyboard className="h-4 w-4" />}
          label="Manuell hinzufügen"
        />
        <AnimatePresence mode="wait" initial={false}>
          {sent ? (
            <motion.div
              key="sent"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 py-3.5 text-sm font-medium text-green-400"
            >
              <Check className="h-4 w-4" />
              An TuneMyCar gesendet
            </motion.div>
          ) : (
            <motion.button
              key="send"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSent(true)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] py-3.5 text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              <Send className="h-4 w-4" />
              An TuneMyCar senden
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

/* ── Photo step ─────────────────────────────────────────── */

function PhotoStep({
  photo,
  onPhoto,
  onConfirm,
  vehicleLabel,
}: {
  photo: string | null;
  onPhoto: (p: string) => void;
  onConfirm: () => void;
  vehicleLabel: string;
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
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="mt-6 flex flex-col gap-4"
    >
      <p className="text-center text-sm text-muted-foreground">
        {vehicleLabel}
      </p>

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
            onClick={() => setSheet(true)}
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
          label="Weiter"
        />
        <button
          onClick={onConfirm}
          className="mt-2.5 w-full text-center text-sm font-medium text-muted-foreground transition-colors hover:text-white"
        >
          Überspringen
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
    </motion.section>
  );
}

/* ── Saving card ────────────────────────────────────────── */

function SavingCard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="glass mt-6 flex flex-col items-center justify-center gap-4 rounded-2xl py-16 text-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500/20 text-green-400"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 300, damping: 18 }}
        >
          <Check className="h-8 w-8" />
        </motion.div>
      </motion.div>
      <div>
        <p className="text-base font-semibold text-white">Fahrzeug gespeichert</p>
        <p className="mt-1 text-sm text-muted-foreground">Zurück zur Garage…</p>
      </div>
    </motion.section>
  );
}

/* ── Scan placeholder ─────────────────────────────────── */

function ScanPlaceholder() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="glass mt-6 flex flex-col items-center justify-center gap-4 rounded-2xl py-16 text-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-primary"
      >
        <Lock className="h-8 w-8" />
      </motion.div>
      <div>
        <p className="text-base font-semibold text-white">Demnächst verfügbar</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Scanne deinen Fahrzeugschein mit der Kamera.
        </p>
      </div>
    </motion.section>
  );
}

/* ── Help screen ───────────────────────────────────────── */

function HelpScreen() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="mt-6 flex flex-col gap-5"
    >
      <div className="glass overflow-hidden rounded-2xl p-5">
        <div className="mx-auto max-w-[260px]">
          <FahrzeugscheinIllustration />
        </div>
      </div>

      <div className="glass rounded-2xl p-5">
        <p className="text-center text-sm leading-relaxed text-white/80">
          Mit <span className="font-semibold text-primary">HSN</span> und{' '}
          <span className="font-semibold text-primary">TSN</span> erkennt TuneMyCar
          dein Fahrzeug automatisch.
        </p>
      </div>
    </motion.section>
  );
}

function FahrzeugscheinIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative aspect-[1.4/1] w-full rounded-lg bg-[#E8EEF4] p-4 shadow-lg"
    >
      <div className="absolute left-4 top-3 h-3 w-12 rounded-sm bg-[#3a4a5a]/30" />
      <div className="absolute right-4 top-3 h-3 w-16 rounded-sm bg-[#3a4a5a]/20" />

      <div className="absolute left-4 top-9 right-4 space-y-1.5">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-6 text-right text-[8px] font-semibold text-[#3a4a5a]/40">
              {i + 1}.
            </span>
            <div className="h-1.5 flex-1 rounded-sm bg-[#3a4a5a]/15" />
          </div>
        ))}
      </div>

      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-4 right-4 rounded-lg border-2 border-primary bg-primary/10 p-2"
      >
        <div className="flex items-center gap-2">
          <span className="rounded bg-primary px-1.5 py-0.5 text-[9px] font-bold text-white">
            2.1
          </span>
          <div className="h-2 flex-1 rounded-sm bg-[#3a4a5a]/25" />
        </div>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="rounded bg-primary px-1.5 py-0.5 text-[9px] font-bold text-white">
            2.2
          </span>
          <div className="h-2 flex-1 rounded-sm bg-[#3a4a5a]/25" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute -right-1 top-[52%] flex items-center gap-1"
      >
        <span className="rounded-full bg-primary px-2 py-0.5 text-[9px] font-bold text-white shadow-lg">
          HSN
        </span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="absolute -right-1 top-[68%] flex items-center gap-1"
      >
        <span className="rounded-full bg-primary px-2 py-0.5 text-[9px] font-bold text-white shadow-lg">
          TSN
        </span>
      </motion.div>
    </motion.div>
  );
}

/* ── Reusable shared components ────────────────────────── */

function PrimaryButton({
  onClick,
  disabled,
  icon,
  label,
  className = '',
}: {
  onClick: () => void;
  disabled?: boolean;
  icon: React.ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <motion.button
      whileHover={disabled ? undefined : { scale: 1.01 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      onClick={onClick}
      disabled={disabled}
      className={`flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none ${className}`}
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

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  maxLength,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  maxLength?: number;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm text-white placeholder:text-muted-foreground/50 outline-none transition-colors focus:border-primary/60 focus:bg-white/[0.06]"
      />
    </label>
  );
}

function Spec({
  icon,
  label,
  value,
}: {
  icon?: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-white/[0.04] px-3.5 py-3">
      <div className="flex items-center gap-1.5 text-primary">
        {icon}
        <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
          {label}
        </span>
      </div>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}


