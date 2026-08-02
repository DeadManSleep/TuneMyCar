export type WizardEngine = {
  name: string;
  power: number;
  fuelType: string;
};

export type WizardGeneration = {
  code: string;
  facelift: boolean;
  yearFrom: number;
  yearTo: number | null;
  engines: WizardEngine[];
};

export type WizardModel = {
  name: string;
  generations: WizardGeneration[];
};

export type WizardBrand = {
  name: string;
  models: WizardModel[];
};

export const popularBrands = [
  'BMW',
  'Audi',
  'Mercedes-Benz',
  'Volkswagen',
  'Mazda',
  'Opel',
  'Ford',
  'Toyota',
  'Skoda',
  'Seat',
];

export const wizardBrands: WizardBrand[] = [
  {
    name: 'Mazda',
    models: [
      {
        name: '2',
        generations: [
          {
            code: 'DE',
            facelift: false,
            yearFrom: 2007,
            yearTo: 2014,
            engines: [
              { name: '1.3', power: 75, fuelType: 'Benzin' },
              { name: '1.5', power: 103, fuelType: 'Benzin' },
            ],
          },
          {
            code: 'DJ',
            facelift: false,
            yearFrom: 2014,
            yearTo: null,
            engines: [
              { name: '1.5 Skyactiv-G', power: 90, fuelType: 'Benzin' },
              { name: '1.5 Skyactiv-D', power: 105, fuelType: 'Diesel' },
            ],
          },
        ],
      },
      {
        name: '3',
        generations: [
          {
            code: 'BL',
            facelift: false,
            yearFrom: 2009,
            yearTo: 2013,
            engines: [
              { name: '1.6 MZ-CD', power: 116, fuelType: 'Diesel' },
              { name: '2.0 MZR', power: 151, fuelType: 'Benzin' },
            ],
          },
          {
            code: 'BM',
            facelift: false,
            yearFrom: 2013,
            yearTo: 2018,
            engines: [
              { name: '2.0 Skyactiv-G', power: 120, fuelType: 'Benzin' },
              { name: '2.2 Skyactiv-D', power: 150, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'BP',
            facelift: false,
            yearFrom: 2018,
            yearTo: null,
            engines: [
              { name: '2.0 Skyactiv-X', power: 180, fuelType: 'Benzin' },
              { name: '1.8 Skyactiv-D', power: 116, fuelType: 'Diesel' },
            ],
          },
        ],
      },
      {
        name: '6',
        generations: [
          {
            code: 'GG',
            facelift: false,
            yearFrom: 2002,
            yearTo: 2005,
            engines: [
              { name: '2.0', power: 147, fuelType: 'Benzin' },
              { name: '2.3', power: 166, fuelType: 'Benzin' },
              { name: 'MPS', power: 260, fuelType: 'Benzin' },
            ],
          },
          {
            code: 'GG Facelift',
            facelift: true,
            yearFrom: 2005,
            yearTo: 2007,
            engines: [
              { name: '2.0', power: 147, fuelType: 'Benzin' },
              { name: '2.3', power: 166, fuelType: 'Benzin' },
              { name: 'MPS', power: 260, fuelType: 'Benzin' },
            ],
          },
          {
            code: 'GH',
            facelift: false,
            yearFrom: 2007,
            yearTo: 2012,
            engines: [
              { name: '2.0 MZR', power: 147, fuelType: 'Benzin' },
              { name: '2.5 MZR', power: 170, fuelType: 'Benzin' },
              { name: '2.0 MZ-CD', power: 140, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'GJ',
            facelift: false,
            yearFrom: 2012,
            yearTo: 2017,
            engines: [
              { name: '2.0 Skyactiv-G', power: 145, fuelType: 'Benzin' },
              { name: '2.2 Skyactiv-D', power: 175, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'GL',
            facelift: false,
            yearFrom: 2017,
            yearTo: null,
            engines: [
              { name: '2.5 Skyactiv-G', power: 194, fuelType: 'Benzin' },
              { name: '2.2 Skyactiv-D', power: 184, fuelType: 'Diesel' },
            ],
          },
        ],
      },
      {
        name: 'CX-3',
        generations: [
          {
            code: 'DK',
            facelift: false,
            yearFrom: 2015,
            yearTo: null,
            engines: [
              { name: '2.0 Skyactiv-G', power: 120, fuelType: 'Benzin' },
              { name: '1.5 Skyactiv-D', power: 105, fuelType: 'Diesel' },
            ],
          },
        ],
      },
      {
        name: 'CX-5',
        generations: [
          {
            code: 'KE',
            facelift: false,
            yearFrom: 2012,
            yearTo: 2017,
            engines: [
              { name: '2.0 Skyactiv-G', power: 165, fuelType: 'Benzin' },
              { name: '2.2 Skyactiv-D', power: 175, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'KF',
            facelift: false,
            yearFrom: 2017,
            yearTo: null,
            engines: [
              { name: '2.5 Skyactiv-G', power: 194, fuelType: 'Benzin' },
              { name: '2.2 Skyactiv-D', power: 184, fuelType: 'Diesel' },
            ],
          },
        ],
      },
      {
        name: 'CX-30',
        generations: [
          {
            code: 'DM',
            facelift: false,
            yearFrom: 2019,
            yearTo: null,
            engines: [
              { name: '2.0 Skyactiv-G', power: 122, fuelType: 'Benzin' },
              { name: '2.0 Skyactiv-X', power: 180, fuelType: 'Benzin' },
            ],
          },
        ],
      },
      {
        name: 'MX-5',
        generations: [
          {
            code: 'NC',
            facelift: false,
            yearFrom: 2005,
            yearTo: 2015,
            engines: [
              { name: '1.8 MZR', power: 126, fuelType: 'Benzin' },
              { name: '2.0 MZR', power: 160, fuelType: 'Benzin' },
            ],
          },
          {
            code: 'ND',
            facelift: false,
            yearFrom: 2015,
            yearTo: null,
            engines: [
              { name: '1.5 Skyactiv-G', power: 132, fuelType: 'Benzin' },
              { name: '2.0 Skyactiv-G', power: 184, fuelType: 'Benzin' },
            ],
          },
        ],
      },
      {
        name: 'RX-8',
        generations: [
          {
            code: 'SE3P',
            facelift: false,
            yearFrom: 2003,
            yearTo: 2012,
            engines: [
              { name: '1.3 Renesis', power: 192, fuelType: 'Benzin' },
              { name: '1.3 Renesis', power: 231, fuelType: 'Benzin' },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'BMW',
    models: [
      {
        name: '3er',
        generations: [
          {
            code: 'E46',
            facelift: false,
            yearFrom: 1998,
            yearTo: 2005,
            engines: [
              { name: '318i', power: 118, fuelType: 'Benzin' },
              { name: '330i', power: 231, fuelType: 'Benzin' },
            ],
          },
          {
            code: 'E90',
            facelift: false,
            yearFrom: 2005,
            yearTo: 2012,
            engines: [
              { name: '320i', power: 150, fuelType: 'Benzin' },
              { name: '330d', power: 245, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'F30',
            facelift: false,
            yearFrom: 2012,
            yearTo: 2019,
            engines: [
              { name: '320i', power: 184, fuelType: 'Benzin' },
              { name: '330e', power: 252, fuelType: 'Hybrid' },
            ],
          },
          {
            code: 'G20',
            facelift: false,
            yearFrom: 2019,
            yearTo: null,
            engines: [
              { name: '318i', power: 140, fuelType: 'Benzin' },
              { name: '330e', power: 252, fuelType: 'Hybrid' },
            ],
          },
        ],
      },
      {
        name: '5er',
        generations: [
          {
            code: 'E60',
            facelift: false,
            yearFrom: 2003,
            yearTo: 2010,
            engines: [
              { name: '520i', power: 170, fuelType: 'Benzin' },
              { name: '530d', power: 235, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'F10',
            facelift: false,
            yearFrom: 2010,
            yearTo: 2016,
            engines: [
              { name: '520d', power: 184, fuelType: 'Diesel' },
              { name: '530i', power: 252, fuelType: 'Benzin' },
            ],
          },
          {
            code: 'G30',
            facelift: false,
            yearFrom: 2017,
            yearTo: null,
            engines: [
              { name: '530e', power: 252, fuelType: 'Hybrid' },
              { name: '540i', power: 340, fuelType: 'Benzin' },
            ],
          },
        ],
      },
      {
        name: '1er',
        generations: [
          {
            code: 'E87',
            facelift: false,
            yearFrom: 2004,
            yearTo: 2011,
            engines: [
              { name: '118i', power: 136, fuelType: 'Benzin' },
              { name: '120d', power: 177, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'F20',
            facelift: false,
            yearFrom: 2011,
            yearTo: 2019,
            engines: [
              { name: '118i', power: 136, fuelType: 'Benzin' },
              { name: '125i', power: 218, fuelType: 'Benzin' },
            ],
          },
          {
            code: 'F40',
            facelift: false,
            yearFrom: 2019,
            yearTo: null,
            engines: [
              { name: '118i', power: 140, fuelType: 'Benzin' },
              { name: '120d', power: 190, fuelType: 'Diesel' },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Audi',
    models: [
      {
        name: 'A3',
        generations: [
          {
            code: '8P',
            facelift: false,
            yearFrom: 2003,
            yearTo: 2012,
            engines: [
              { name: '1.6 FSI', power: 115, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 140, fuelType: 'Diesel' },
            ],
          },
          {
            code: '8V',
            facelift: false,
            yearFrom: 2012,
            yearTo: 2020,
            engines: [
              { name: '1.4 TFSI', power: 150, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 150, fuelType: 'Diesel' },
            ],
          },
          {
            code: '8Y',
            facelift: false,
            yearFrom: 2020,
            yearTo: null,
            engines: [
              { name: '1.5 TFSI', power: 150, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 150, fuelType: 'Diesel' },
            ],
          },
        ],
      },
      {
        name: 'A4',
        generations: [
          {
            code: 'B7',
            facelift: false,
            yearFrom: 2004,
            yearTo: 2008,
            engines: [
              { name: '2.0 TFSI', power: 200, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 140, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'B8',
            facelift: false,
            yearFrom: 2008,
            yearTo: 2015,
            engines: [
              { name: '2.0 TFSI', power: 211, fuelType: 'Benzin' },
              { name: '3.0 TDI', power: 245, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'B9',
            facelift: false,
            yearFrom: 2016,
            yearTo: null,
            engines: [
              { name: '2.0 TFSI', power: 190, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 190, fuelType: 'Diesel' },
            ],
          },
        ],
      },
      {
        name: 'A6',
        generations: [
          {
            code: 'C7',
            facelift: false,
            yearFrom: 2011,
            yearTo: 2018,
            engines: [
              { name: '2.0 TDI', power: 177, fuelType: 'Diesel' },
              { name: '3.0 TDI', power: 320, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'C8',
            facelift: false,
            yearFrom: 2018,
            yearTo: null,
            engines: [
              { name: '2.0 TDI', power: 204, fuelType: 'Diesel' },
              { name: '3.0 TDI', power: 347, fuelType: 'Diesel' },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Mercedes-Benz',
    models: [
      {
        name: 'A-Klasse',
        generations: [
          {
            code: 'W176',
            facelift: false,
            yearFrom: 2012,
            yearTo: 2018,
            engines: [
              { name: 'A 180', power: 122, fuelType: 'Benzin' },
              { name: 'A 220', power: 184, fuelType: 'Benzin' },
            ],
          },
          {
            code: 'W177',
            facelift: false,
            yearFrom: 2018,
            yearTo: null,
            engines: [
              { name: 'A 200', power: 163, fuelType: 'Benzin' },
              { name: 'A 250', power: 224, fuelType: 'Benzin' },
            ],
          },
        ],
      },
      {
        name: 'C-Klasse',
        generations: [
          {
            code: 'W204',
            facelift: false,
            yearFrom: 2007,
            yearTo: 2014,
            engines: [
              { name: 'C 180', power: 156, fuelType: 'Benzin' },
              { name: 'C 220 CDI', power: 170, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'W205',
            facelift: false,
            yearFrom: 2014,
            yearTo: 2021,
            engines: [
              { name: 'C 220 d', power: 194, fuelType: 'Diesel' },
              { name: 'C 300', power: 245, fuelType: 'Benzin' },
            ],
          },
          {
            code: 'W206',
            facelift: false,
            yearFrom: 2021,
            yearTo: null,
            engines: [
              { name: 'C 220 d', power: 200, fuelType: 'Diesel' },
              { name: 'C 300', power: 258, fuelType: 'Benzin' },
            ],
          },
        ],
      },
      {
        name: 'E-Klasse',
        generations: [
          {
            code: 'W212',
            facelift: false,
            yearFrom: 2009,
            yearTo: 2016,
            engines: [
              { name: 'E 200', power: 184, fuelType: 'Benzin' },
              { name: 'E 220 CDI', power: 170, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'W213',
            facelift: false,
            yearFrom: 2016,
            yearTo: null,
            engines: [
              { name: 'E 200', power: 197, fuelType: 'Benzin' },
              { name: 'E 220 d', power: 194, fuelType: 'Diesel' },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Volkswagen',
    models: [
      {
        name: 'Golf',
        generations: [
          {
            code: '5G',
            facelift: false,
            yearFrom: 2003,
            yearTo: 2008,
            engines: [
              { name: '1.4 TSI', power: 122, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 140, fuelType: 'Diesel' },
            ],
          },
          {
            code: '6G',
            facelift: false,
            yearFrom: 2008,
            yearTo: 2012,
            engines: [
              { name: '1.4 TSI', power: 160, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 140, fuelType: 'Diesel' },
            ],
          },
          {
            code: '7G',
            facelift: false,
            yearFrom: 2012,
            yearTo: 2019,
            engines: [
              { name: '1.4 TSI', power: 150, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 150, fuelType: 'Diesel' },
            ],
          },
          {
            code: '8G',
            facelift: false,
            yearFrom: 2020,
            yearTo: null,
            engines: [
              { name: '1.5 TSI', power: 130, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 150, fuelType: 'Diesel' },
            ],
          },
        ],
      },
      {
        name: 'Passat',
        generations: [
          {
            code: 'B7',
            facelift: false,
            yearFrom: 2010,
            yearTo: 2014,
            engines: [
              { name: '1.4 TSI', power: 122, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 140, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'B8',
            facelift: false,
            yearFrom: 2014,
            yearTo: 2023,
            engines: [
              { name: '1.4 TSI', power: 150, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 190, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'B9',
            facelift: false,
            yearFrom: 2023,
            yearTo: null,
            engines: [
              { name: '2.0 TSI', power: 204, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 193, fuelType: 'Diesel' },
            ],
          },
        ],
      },
      {
        name: 'Polo',
        generations: [
          {
            code: '6R',
            facelift: false,
            yearFrom: 2009,
            yearTo: 2014,
            engines: [
              { name: '1.2 TSI', power: 90, fuelType: 'Benzin' },
              { name: '1.6 TDI', power: 75, fuelType: 'Diesel' },
            ],
          },
          {
            code: '6C',
            facelift: false,
            yearFrom: 2014,
            yearTo: 2017,
            engines: [
              { name: '1.0 TSI', power: 95, fuelType: 'Benzin' },
              { name: '1.4 TDI', power: 90, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'AW',
            facelift: false,
            yearFrom: 2017,
            yearTo: null,
            engines: [
              { name: '1.0 TSI', power: 95, fuelType: 'Benzin' },
              { name: '1.6 TDI', power: 95, fuelType: 'Diesel' },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Toyota',
    models: [
      {
        name: 'Corolla',
        generations: [
          {
            code: 'E12',
            facelift: false,
            yearFrom: 2002,
            yearTo: 2007,
            engines: [
              { name: '1.4 VVT-i', power: 97, fuelType: 'Benzin' },
              { name: '2.0 D-4D', power: 116, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'E15',
            facelift: false,
            yearFrom: 2007,
            yearTo: 2018,
            engines: [
              { name: '1.6 Valvematic', power: 132, fuelType: 'Benzin' },
              { name: '2.0 D-4D', power: 126, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'E21',
            facelift: false,
            yearFrom: 2018,
            yearTo: null,
            engines: [
              { name: '1.8 Hybrid', power: 122, fuelType: 'Hybrid' },
              { name: '2.0 Hybrid', power: 152, fuelType: 'Hybrid' },
            ],
          },
        ],
      },
      {
        name: 'Yaris',
        generations: [
          {
            code: 'XP13',
            facelift: false,
            yearFrom: 2014,
            yearTo: 2020,
            engines: [
              { name: '1.0 VVT-i', power: 69, fuelType: 'Benzin' },
              { name: '1.5 Hybrid', power: 100, fuelType: 'Hybrid' },
            ],
          },
          {
            code: 'XP21',
            facelift: false,
            yearFrom: 2020,
            yearTo: null,
            engines: [
              { name: '1.5 Hybrid', power: 116, fuelType: 'Hybrid' },
            ],
          },
        ],
      },
      {
        name: 'RAV4',
        generations: [
          {
            code: 'XA40',
            facelift: false,
            yearFrom: 2013,
            yearTo: 2018,
            engines: [
              { name: '2.0 VVT-i', power: 151, fuelType: 'Benzin' },
              { name: '2.5 Hybrid', power: 197, fuelType: 'Hybrid' },
            ],
          },
          {
            code: 'XA50',
            facelift: false,
            yearFrom: 2018,
            yearTo: null,
            engines: [
              { name: '2.5 Hybrid', power: 218, fuelType: 'Hybrid' },
              { name: '2.0 VVT-i', power: 173, fuelType: 'Benzin' },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Opel',
    models: [
      {
        name: 'Astra',
        generations: [
          {
            code: 'J',
            facelift: false,
            yearFrom: 2009,
            yearTo: 2015,
            engines: [
              { name: '1.4 Turbo', power: 140, fuelType: 'Benzin' },
              { name: '2.0 CDTI', power: 165, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'K',
            facelift: false,
            yearFrom: 2015,
            yearTo: 2021,
            engines: [
              { name: '1.4 Turbo', power: 150, fuelType: 'Benzin' },
              { name: '1.6 CDTI', power: 136, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'L',
            facelift: false,
            yearFrom: 2021,
            yearTo: null,
            engines: [
              { name: '1.2 Turbo', power: 130, fuelType: 'Benzin' },
              { name: '1.5 Diesel', power: 122, fuelType: 'Diesel' },
            ],
          },
        ],
      },
      {
        name: 'Corsa',
        generations: [
          {
            code: 'D',
            facelift: false,
            yearFrom: 2006,
            yearTo: 2014,
            engines: [
              { name: '1.2', power: 80, fuelType: 'Benzin' },
              { name: '1.3 CDTI', power: 95, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'E',
            facelift: false,
            yearFrom: 2014,
            yearTo: 2019,
            engines: [
              { name: '1.0 Turbo', power: 90, fuelType: 'Benzin' },
              { name: '1.3 CDTI', power: 95, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'F',
            facelift: false,
            yearFrom: 2019,
            yearTo: null,
            engines: [
              { name: '1.2 Turbo', power: 100, fuelType: 'Benzin' },
              { name: '1.5 Diesel', power: 102, fuelType: 'Diesel' },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Ford',
    models: [
      {
        name: 'Focus',
        generations: [
          {
            code: 'Mk2',
            facelift: false,
            yearFrom: 2004,
            yearTo: 2011,
            engines: [
              { name: '1.6', power: 100, fuelType: 'Benzin' },
              { name: '2.0 TDCi', power: 136, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'Mk3',
            facelift: false,
            yearFrom: 2011,
            yearTo: 2018,
            engines: [
              { name: '1.0 EcoBoost', power: 125, fuelType: 'Benzin' },
              { name: '2.0 TDCi', power: 150, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'Mk4',
            facelift: false,
            yearFrom: 2018,
            yearTo: null,
            engines: [
              { name: '1.0 EcoBoost', power: 155, fuelType: 'Benzin' },
              { name: '2.0 EcoBlue', power: 150, fuelType: 'Diesel' },
            ],
          },
        ],
      },
      {
        name: 'Fiesta',
        generations: [
          {
            code: 'Mk6',
            facelift: false,
            yearFrom: 2008,
            yearTo: 2017,
            engines: [
              { name: '1.25', power: 82, fuelType: 'Benzin' },
              { name: '1.6 TDCi', power: 95, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'Mk7',
            facelift: false,
            yearFrom: 2017,
            yearTo: 2023,
            engines: [
              { name: '1.0 EcoBoost', power: 100, fuelType: 'Benzin' },
              { name: '1.5 TDCi', power: 85, fuelType: 'Diesel' },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Skoda',
    models: [
      {
        name: 'Octavia',
        generations: [
          {
            code: '5E',
            facelift: false,
            yearFrom: 2013,
            yearTo: 2019,
            engines: [
              { name: '1.4 TSI', power: 150, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 150, fuelType: 'Diesel' },
            ],
          },
          {
            code: '5L',
            facelift: false,
            yearFrom: 2019,
            yearTo: null,
            engines: [
              { name: '1.5 TSI', power: 150, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 190, fuelType: 'Diesel' },
            ],
          },
        ],
      },
      {
        name: 'Fabia',
        generations: [
          {
            code: 'NJ',
            facelift: false,
            yearFrom: 2014,
            yearTo: 2021,
            engines: [
              { name: '1.0 MPI', power: 60, fuelType: 'Benzin' },
              { name: '1.4 TDI', power: 90, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'PJ',
            facelift: false,
            yearFrom: 2021,
            yearTo: null,
            engines: [
              { name: '1.0 TSI', power: 110, fuelType: 'Benzin' },
              { name: '1.0 TSI', power: 130, fuelType: 'Benzin' },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Seat',
    models: [
      {
        name: 'Leon',
        generations: [
          {
            code: '5F',
            facelift: false,
            yearFrom: 2012,
            yearTo: 2020,
            engines: [
              { name: '1.4 TSI', power: 150, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 150, fuelType: 'Diesel' },
            ],
          },
          {
            code: 'KL',
            facelift: false,
            yearFrom: 2020,
            yearTo: null,
            engines: [
              { name: '1.5 TSI', power: 150, fuelType: 'Benzin' },
              { name: '2.0 TDI', power: 190, fuelType: 'Diesel' },
            ],
          },
        ],
      },
      {
        name: 'Ibiza',
        generations: [
          {
            code: '6F',
            facelift: false,
            yearFrom: 2008,
            yearTo: 2017,
            engines: [
              { name: '1.2 TSI', power: 90, fuelType: 'Benzin' },
              { name: '1.2 TDI', power: 75, fuelType: 'Diesel' },
            ],
          },
          {
            code: '6K1',
            facelift: false,
            yearFrom: 2017,
            yearTo: null,
            engines: [
              { name: '1.0 TSI', power: 95, fuelType: 'Benzin' },
              { name: '1.6 TDI', power: 95, fuelType: 'Diesel' },
            ],
          },
        ],
      },
    ],
  },
];

export function brandLogo(brand: string): string {
  const key = brand.toLowerCase().replace(/[^a-z0-9]/g, '');
  return `https://logo.clearbit.com/${brand.toLowerCase().replace(/\s/g, '')}.com`;
}

export function yearRange(gen: WizardGeneration): string {
  return gen.yearTo
    ? `${gen.yearFrom}–${gen.yearTo}`
    : `${gen.yearFrom}–heute`;
}
