'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Plus, Wrench } from 'lucide-react';
import { BottomNav, type TabId } from '@/components/bottom-nav';
import { GarageView } from '@/components/garage-view';
import { type Vehicle } from '@/lib/vehicles';
import { useLocalStorage } from '@/hooks/use-local-storage';

export default function Home() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>('garage');
  const [vehicles, setVehicles] = useLocalStorage<Vehicle[]>(
    'tunemycar:vehicles',
    [],
  );

  const handleAdd = () => router.push('/add');
  const handleTune = (id: string) => router.push(`/tune/${id}`);
  const handleEdit = (id: string) => router.push(`/add?edit=${id}`);
  const handleUpdateImage = (id: string, image: string) => {
    setVehicles((prev) =>
      prev.map((v) => (v.id === id ? { ...v, image } : v)),
    );
  };

  return (
    <main className="relative mx-auto flex min-h-[100dvh] w-full max-w-md flex-col px-5 pb-28 pt-10 safe-top">
      <Header />

      {activeTab === 'garage' && (
        <GarageView
          vehicles={vehicles}
          onAdd={handleAdd}
          onTune={handleTune}
          onUpdateImage={handleUpdateImage}
          onEdit={handleEdit}
        />
      )}

      {activeTab !== 'garage' && <PlaceholderTab tab={activeTab} />}

      <BottomNav active={activeTab} onChange={setActiveTab} />
    </main>
  );
}

function Header() {
  return (
    <header className="flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-2.5"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/30">
          <Wrench className="h-4.5 w-4.5 text-white" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white">
          TuneMyCar
        </h1>
      </motion.div>
    </header>
  );
}

function PlaceholderTab({ tab }: { tab: TabId }) {
  const labels: Record<TabId, string> = {
    garage: 'Garage',
    camera: 'Kamera',
    community: 'Community',
    profile: 'Profil',
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="glass mt-8 flex flex-col items-center justify-center gap-3 rounded-2xl py-16 text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
        <Plus className="h-6 w-6" />
      </div>
      <p className="text-sm font-medium text-white">{labels[tab]}</p>
      <p className="text-xs text-muted-foreground">Bald verfügbar</p>
    </motion.div>
  );
}
