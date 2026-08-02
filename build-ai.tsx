'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { AddVehicle } from '@/components/add-vehicle';
import { type Vehicle } from '@/lib/vehicles';
import { useLocalStorage } from '@/hooks/use-local-storage';

function AddVehicleContent() {
  const searchParams = useSearchParams();
  const editId = searchParams.get('edit');
  const [vehicles, setVehicles] = useLocalStorage<Vehicle[]>(
    'tunemycar:vehicles',
    [],
  );

  const editingVehicle = editId
    ? vehicles.find((v) => v.id === editId) ?? null
    : null;

  const handleSave = (vehicle: Vehicle) => {
    setVehicles((prev) => [vehicle, ...prev.filter((v) => v.id !== vehicle.id)]);
  };

  return <AddVehicle onSave={handleSave} initialVehicle={editingVehicle} />;
}

export default function AddVehiclePage() {
  return (
    <Suspense fallback={null}>
      <AddVehicleContent />
    </Suspense>
  );
}
