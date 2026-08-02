export type Vehicle = {
  id: string;
  brand: string;
  model: string;
  year: number;
  engine: string;
  color: string;
  power: string;
  licensePlate: string;
  image: string;
};

export const carBrands: string[] = [
  'Audi',
  'BMW',
  'Mercedes-Benz',
  'Volkswagen',
  'Mazda',
  'Toyota',
  'Honda',
  'Nissan',
  'Subaru',
  'Mitsubishi',
  'Ford',
  'Opel',
  'Renault',
  'Peugeot',
  'Hyundai',
  'Kia',
  'Volvo',
  'Porsche',
  'Lexus',
  'Mini',
  'Skoda',
  'Seat',
  'Cupra',
  'Tesla',
  'Suzuki',
  'Fiat',
  'Alfa Romeo',
  'Sonstige',
];

export const defaultVehicles: Vehicle[] = [];

export function vehicleName(v: Vehicle): string {
  return `${v.brand} ${v.model}`;
}
