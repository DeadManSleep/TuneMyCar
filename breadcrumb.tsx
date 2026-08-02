'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Wrench,
  Camera,
  ImagePlus,
  Pencil,
  Car,
  Gauge,
  Zap,
  Calendar,
  Palette,
  Hash,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { Vehicle } from '@/lib/vehicles';
import { vehicleName } from '@/lib/vehicles';

type Props = {
  vehicles: Vehicle[];
  onAdd: () => void;
  onTune: (id: string) => void;
  onUpdateImage: (id: string, image: string) => void;
  onEdit: (id: string) => void;
};

export function GarageView({
  vehicles,
  onAdd,
  onTune,
  onUpdateImage,
  onEdit,
}: Props) {
  const [active, setActive] = useState(0);
  const index = Math.min(active, vehicles.length - 1);
  const vehicle = vehicles[index];

  if (vehicles.length === 0) {
    return (
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="glass mt-8 flex flex-col items-center justify-center gap-4 rounded-2xl py-16 text-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <Car className="h-8 w-8" />
        </div>
        <div>
          <p className="text-base font-semibold text-white">Deine Garage ist leer</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Füge dein erstes Fahrzeug hinzu, um mit dem Tuning zu beginnen.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={onAdd}
          className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25"
        >
          <Plus className="h-4 w-4" />
          Fahrzeug hinzufügen
        </motion.button>
      </motion.section>
    );
  }

  const goPrev = () => setActive((i) => Math.max(0, i - 1));
  const goNext = () => setActive((i) => Math.min(vehicles.length - 1, i + 1));

  return (
    <>
      <section className="relative mt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={vehicle.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <VehicleHero
              vehicle={vehicle}
              onTune={() => onTune(vehicle.id)}
              onUpdateImage={onUpdateImage}
              onEdit={() => onEdit(vehicle.id)}
            />
          </motion.div>
        </AnimatePresence>

        {vehicles.length > 1 && (
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              onClick={goPrev}
              disabled={index === 0}
              className="glass flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-white disabled:opacity-30"
              aria-label="Vorheriges Fahrzeug"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {vehicles.map((v, i) => (
                <button
                  key={v.id}
                  onClick={() => setActive(i)}
                  aria-label={`Fahrzeug ${i + 1}`}
                  className="h-1.5 rounded-full transition-all"
                  style={{
                    width: i === index ? 22 : 6,
                    backgroundColor:
                      i === index ? 'var(--primary)' : 'rgba(255,255,255,0.2)',
                  }}
                />
              ))}
            </div>
            <button
              onClick={goNext}
              disabled={index === vehicles.length - 1}
              className="glass flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-white disabled:opacity-30"
              aria-label="Nächstes Fahrzeug"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      <motion.button
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 340, damping: 22, delay: 0.3 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.92 }}
        onClick={onAdd}
        className="fixed bottom-24 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-xl shadow-primary/40"
        aria-label="Fahrzeug hinzufügen"
      >
        <Plus className="h-6 w-6" />
      </motion.button>
    </>
  );
}

function VehicleHero({
  vehicle,
  onTune,
  onUpdateImage,
  onEdit,
}: {
  vehicle: Vehicle;
  onTune: () => void;
  onUpdateImage: (id: string, image: string) => void;
  onEdit: () => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const [sheet, setSheet] = useState(false);
  const hasImage = Boolean(vehicle.image);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onUpdateImage(vehicle.id, reader.result as string);
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const pickGallery = () => {
    setSheet(false);
    setTimeout(() => fileRef.current?.click(), 250);
  };
  const pickCamera = () => {
    setSheet(false);
    setTimeout(() => cameraRef.current?.click(), 250);
  };

  return (
    <>
      <div className="glass overflow-hidden rounded-3xl">
        <div className="relative h-60 w-full overflow-hidden sm:h-72">
          {hasImage ? (
            <>
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${vehicle.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115] via-transparent to-transparent" />
              <motion.button
                onClick={() => setSheet(true)}
                whileTap={{ scale: 0.94 }}
                className="glass-strong absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:text-primary"
                aria-label="Foto ändern"
              >
                <Camera className="h-4.5 w-4.5" />
              </motion.button>
            </>
          ) : (
            <motion.button
              onClick={() => setSheet(true)}
              whileTap={{ scale: 0.985 }}
              className="flex absolute inset-0 h-full w-full flex-col items-center justify-center gap-3 border border-dashed border-white/15 bg-white/[0.03] text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              aria-label="Fahrzeugfoto hinzufügen"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-primary"
              >
                <Camera className="h-8 w-8" />
              </motion.div>
              <span className="text-sm font-medium">Fahrzeugfoto hinzufügen</span>
            </motion.button>
          )}

          <div className="absolute left-4 top-4 flex items-center gap-2">
            <span className="glass-strong rounded-full px-3 py-1 text-xs font-medium text-white/90">
              {vehicle.year}
            </span>
            {vehicle.licensePlate && (
              <span className="glass-strong flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-white/90">
                <Hash className="h-3 w-3" />
                {vehicle.licensePlate}
              </span>
            )}
          </div>

          <button
            onClick={onEdit}
            className="glass-strong absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition-colors hover:text-primary"
            aria-label="Fahrzeug bearbeiten"
          >
            <Pencil className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          <h2 className="text-2xl font-bold tracking-tight text-white">
            {vehicleName(vehicle)}
          </h2>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onTune}
            className="group mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-base font-semibold text-white shadow-lg shadow-primary/30 transition-colors"
          >
            <Wrench className="h-5 w-5" />
            Tuning starten
          </motion.button>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <InfoCell
              icon={<Gauge className="h-4 w-4" />}
              label="Motor"
              value={vehicle.engine}
            />
            <InfoCell
              icon={<Zap className="h-4 w-4" />}
              label="Leistung"
              value={vehicle.power}
            />
            <InfoCell
              icon={<Calendar className="h-4 w-4" />}
              label="Baujahr"
              value={`${vehicle.year}`}
            />
            <InfoCell
              icon={<Palette className="h-4 w-4" />}
              label="Farbe"
              value={vehicle.color}
            />
          </div>
        </div>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFile}
      />

      <AnimatePresence>
        {sheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-end justify-center"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setSheet(false)}
            />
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
              <SheetItem
                icon={<Camera className="h-5 w-5" />}
                label="Kamera"
                onClick={pickCamera}
              />
              <SheetItem
                icon={<ImagePlus className="h-5 w-5" />}
                label="Galerie"
                onClick={pickGallery}
              />
              <div className="h-px w-full bg-white/10" />
              <SheetItem label="Abbrechen" cancel onClick={() => setSheet(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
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

function InfoCell({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-white/[0.04] px-4 py-3">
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
