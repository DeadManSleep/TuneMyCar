import database from './vehicles.json';

export type VehicleRecord = {
  hsn: string;
  tsn: string;
  brand: string;
  model: string;
  generation: string;
  facelift: boolean;
  bodyType: string;
  engine: string;
  fuelType: string;
  horsepower: number;
  transmission: string;
  driveType: string;
  yearFrom: number;
  yearTo: number;
};

export type VehicleLookupResult = VehicleRecord;

export type VehicleLookupResponse = {
  found: boolean;
  vehicle: VehicleLookupResult | null;
};

export type VehicleLookupClient = {
  search(hsn: string, tsn: string): Promise<VehicleLookupResponse>;
};

const localClient: VehicleLookupClient = {
  async search(hsn, tsn) {
    const h = hsn.trim().toUpperCase();
    const t = tsn.trim().toUpperCase();
    const match = (database as VehicleRecord[]).find(
      (v) => v.hsn.toUpperCase() === h && v.tsn.toUpperCase() === t,
    );
    return { found: Boolean(match), vehicle: match ?? null };
  },
};

let activeClient: VehicleLookupClient = localClient;

export function setVehicleLookupClient(client: VehicleLookupClient) {
  activeClient = client;
}

export async function searchVehicle(
  hsn: string,
  tsn: string,
): Promise<VehicleLookupResponse> {
  return activeClient.search(hsn, tsn);
}
