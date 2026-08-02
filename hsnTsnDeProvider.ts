import type { Vehicle } from './vehicles';
import {
  searchVehicle,
  type VehicleLookupResult,
} from './vehicle-database';

export type { VehicleLookupResult } from './vehicle-database';

export async function lookupVehicle(
  hsn: string,
  tsn: string,
): Promise<VehicleLookupResult | null> {
  const { vehicle } = await searchVehicle(hsn, tsn);
  return vehicle;
}

export function yearsLabel(v: VehicleLookupResult): string {
  return v.yearTo >= new Date().getFullYear()
    ? `seit ${v.yearFrom}`
    : `${v.yearFrom}–${v.yearTo}`;
}

export function vehicleFromLookup(
  result: VehicleLookupResult,
  id: string,
  image: string,
): Vehicle {
  return {
    id,
    brand: result.brand,
    model: result.model,
    year: result.yearFrom,
    engine: result.engine,
    color: '',
    power: `${result.horsepower} PS`,
    licensePlate: '',
    image,
  };
}
