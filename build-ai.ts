'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Gauge,
  Zap,
  Calendar,
  ChevronRight,
  Wrench,
  Palette,
  Hash,
  Camera,
  ImagePlus,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import type { Vehicle } from '@/lib/vehicles';
import { vehicleName } from '@/lib/vehicles';

type Props = {
  vehicle: Vehicle;
  index?: number;
  onTune?: () => void;
  onUpdateImage?: (id: string, image: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
};

type SheetMode = 'addPhoto' | 'photoActions' | null;

export function VehicleCard({
  vehicle,
  index = 0,
  onTune,
  onUpdateImage,
  onEdit,
  onDelete,
}: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const [sheet, setSheet] = useState<SheetMode>(null);

  const hasImage = Boolean(vehicle.image);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onUpdateImage?.(vehicle.id, reader.result as string);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const pickFromGallery = () => {
    setSheet(null);
    setTimeout(() => fileRef.current?.click(), 250);
  };

  const pickFromCamera = () => {
    setSheet(null);
    setTimeout(() => cameraRef.current?.click(), 250);
  };

  const handleImageTap = () => {
    setSheet(hasImage ? 'photoActions' : 'addPhoto');
  };

  const handleEdit = () => {
    setSheet(null);
    setTimeout(() => onEdit?.(vehicle.id), 250);
  };

  const handleDelete = () => {
    setSheet(null);
    setTimeout(() => onDelete?.(vehicle.id), 250);
  };

  const handleChangePhoto = () => {
    setSheet('addPhoto');
  };

  return (
    <>
      <motion.article
        layout
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
        transition={{
          duration: 0.6,
          delay: 0.15 + index * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="glass relative overflow-hidden rounded-2xl"
      >
        <div className="relative h-44 w-full overflow-hidden sm:h-52">
          {hasImage ? (
            <motion.button
              onClick={handleImageTap}
              whileTap={{ scale: 0.98 }}
              className="absolute inset-0 h-full w-full"
              aria-label="Foto-Aktionen"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${vehicle.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D24] via-[#1A1D24]/40 to-transparent" />
            </motion.button>
          ) : (
            <motion.button
              onClick={handleImageTap}
              whileTap={{ scale: 0.98 }}
              className="flex absolute inset-0 h-full w-full flex-col items-center justify-center gap-3 border border-dashed border-white/15 bg-white/[0.03] text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              aria-label="Fahrzeugfoto hinzufügen"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary"
              >
                <Camera className="h-7 w-7" />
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
        </div>

        <div className="p-5">
          <h2 className="text-xl font-semibold tracking-tight text-white">
            {vehicleName(vehicle)}
          </h2>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <Spec icon={<Gauge className="h-4 w-4" />} label="Motor" value={vehicle.engine} />
            <Spec icon={<Zap className="h-4 w-4" />} label="Leistung" value={vehicle.power} />
            <Spec icon={<Calendar className="h-4 w-4" />} label="Baujahr" value={`${vehicle.year}`} />
            <Spec icon={<Palette className="h-4 w-4" />} label="Farbe" value={vehicle.color} />
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => {
              e.stopPropagation();
              onTune?.();
            }}
            className="group mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-colors"
          >
            <Wrench className="h-4 w-4" />
            Editor öffnen
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </motion.button>
        </div>
      </motion.article>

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
          <ActionSheet onClose={() => setSheet(null)}>
            {sheet === 'addPhoto' && (
              <>
                <SheetItem
                  icon={<Camera className="h-5 w-5" />}
                  label="Kamera"
                  onClick={pickFromCamera}
                />
                <SheetItem
                  icon={<ImagePlus className="h-5 w-5" />}
                  label="Aus Galerie auswählen"
                  onClick={pickFromGallery}
                />
                <SheetDivider />
                <SheetItem label="Abbrechen" cancel onClick={() => setSheet(null)} />
              </>
            )}
            {sheet === 'photoActions' && (
              <>
                <SheetItem
                  icon={<ImagePlus className="h-5 w-5" />}
                  label="Foto ändern"
                  onClick={handleChangePhoto}
                />
                <SheetItem
                  icon={<Pencil className="h-5 w-5" />}
                  label="Fahrzeug bearbeiten"
                  onClick={handleEdit}
                />
                <SheetItem
                  icon={<Trash2 className="h-5 w-5" />}
                  label="Fahrzeug löschen"
                  danger
                  onClick={handleDelete}
                />
                <SheetDivider />
                <SheetItem label="Abbrechen" cancel onClick={() => setSheet(null)} />
              </>
            )}
          </ActionSheet>
        )}
      </AnimatePresence>
    </>
  );
}

function ActionSheet({
  children,
  onClose,
}: {
  children: React.ReactNode;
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
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        className="relative mx-3 mb-3 w-full max-w-md overflow-hidden rounded-2xl"
      >
        <div className="glass-strong overflow-hidden rounded-2xl">
          <div className="flex justify-center pb-1.5 pt-2">
            <span className="h-1 w-10 rounded-full bg-white/20" />
          </div>
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

function SheetItem({
  icon,
  label,
  onClick,
  danger,
  cancel,
}: {
  icon?: React.ReactNode;
  label: string;
  onClick: () => void;
  danger?: boolean;
  cancel?: boolean;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`flex w-full items-center gap-3 px-5 py-4 text-left text-[15px] font-medium transition-colors hover:bg-white/[0.04] ${
        danger
          ? 'text-red-400'
          : cancel
            ? 'text-white/70'
            : 'text-white'
      }`}
    >
      {icon && (
        <span className={danger ? 'text-red-400' : 'text-primary'}>{icon}</span>
      )}
      {label}
    </motion.button>
  );
}

function SheetDivider() {
  return <div className="h-px w-full bg-white/10" />;
}

function Spec({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-white/[0.04] px-3 py-2.5">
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
