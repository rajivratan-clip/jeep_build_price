export type DriveType = '4x2' | '4x4';
export type SeatingType = '2-row' | '3-row';

export interface VehicleModel {
  id: string;
  name: string;
  basePrice: number;
  baseLease: number;
  availableSeating: SeatingType[];
  availableDrive: DriveType[];
  image: string;
  images?: Record<string, string>;
}

export const vehicleModels: VehicleModel[] = [
  {
    id: 'laredo',
    name: 'Laredo',
    basePrice: 38920,
    baseLease: 477,
    availableSeating: ['2-row', '3-row'],
    availableDrive: ['4x2', '4x4'],
    image: '/images/laredo.avif',
    images: {
      'diamond-black': '/Laredo black crystal pearl.avif',
      'grey-metallic': '/Laredo grey metalic black.avif',
      'velvet-red': '/Laredo red pearl.avif',
      'silver-zynth': '/Laredo silver zynith.avif',
      'bright-white': '/Laredo white clear coat.avif'
    }
  },
  {
    id: 'laredo-x',
    name: 'Laredo X',
    basePrice: 41415,
    baseLease: 484,
    availableSeating: ['2-row', '3-row'],
    availableDrive: ['4x2', '4x4'],
    image: '/images/laredo-x.avif',
    images: {
      'diamond-black': '/Laredo X black crystal pearl.avif',
      'grey-metallic': '/Laredo X grey metalic black.avif',
      'velvet-red': '/Laredo X red pearl.avif',
      'silver-zynth': '/Laredo X silver zynith.avif',
      'bright-white': '/Laredo X white clear coat.avif'
    }
  },
  {
    id: 'laredo-altitude',
    name: 'Laredo Altitude',
    basePrice: 44360,
    baseLease: 517,
    availableSeating: ['2-row', '3-row'],
    availableDrive: ['4x2', '4x4'],
    image: '/images/laredo-altitude.avif',
    images: {
      'diamond-black': '/Laredo altitude black crystal pearl.avif',
      'grey-metallic': '/Laredo altitude grey metalic black.avif',
      'velvet-red': '/Laredo altitude red pearl.avif',
      'silver-zynth': '/Laredo altitude silver zynith.avif',
      'bright-white': '/Laredo altitude white clear coat.avif'
    }
  },
  {
    id: 'limited',
    name: 'Limited',
    basePrice: 44320,
    baseLease: 503,
    availableSeating: ['2-row', '3-row'],
    availableDrive: ['4x2', '4x4'],
    image: '/images/limited.avif',
    images: {
      'diamond-black': '/Laredo altitude black crystal pearl.avif',
      'grey-metallic': '/Laredo altitude grey metalic black.avif',
      'velvet-red': '/Laredo altitude red pearl.avif',
      'silver-zynth': '/Laredo altitude silver zynith.avif',
      'bright-white': '/Laredo altitude white clear coat.avif'
    }
  },
  {
    id: '85th-anniversary',
    name: '85th Anniversary Edition',
    basePrice: 50415,
    baseLease: 551,
    availableSeating: ['2-row', '3-row'],
    availableDrive: ['4x4'],
    image: '/images/laredo-altitude.avif',
    images: {
      'diamond-black': '/Laredo X black crystal pearl.avif',
      'grey-metallic': '/Laredo X grey metalic black.avif',
      'velvet-red': '/Laredo X red pearl.avif',
      'silver-zynth': '/Laredo X silver zynith.avif',
      'bright-white': '/Laredo X white clear coat.avif'
    }
  },
  {
    id: 'limited-reserve',
    name: 'Limited Reserve',
    basePrice: 51915,
    baseLease: 583,
    availableSeating: ['2-row', '3-row'],
    availableDrive: ['4x4'],
    image: '/images/limited-reserve.avif',
    images: {
      'diamond-black': '/Laredo black crystal pearl.avif',
      'grey-metallic': '/Laredo grey metalic black.avif',
      'velvet-red': '/Laredo red pearl.avif',
      'silver-zynth': '/Laredo silver zynith.avif',
      'bright-white': '/Laredo white clear coat.avif'
    }
  },
  {
    id: 'summit',
    name: 'Summit',
    basePrice: 60600,
    baseLease: 704,
    availableSeating: ['2-row', '3-row'],
    availableDrive: ['4x4'],
    image: '/images/summit.avif',
    images: {
      'diamond-black': '/Laredo altitude black crystal pearl.avif',
      'grey-metallic': '/Laredo altitude grey metalic black.avif',
      'velvet-red': '/Laredo altitude red pearl.avif',
      'silver-zynth': '/Laredo altitude silver zynith.avif',
      'bright-white': '/Laredo altitude white clear coat.avif'
    }
  }
];

export interface ColorOption {
  id: string;
  name: string;
  price: number;
  hex: string;
}

export const exteriorColors: ColorOption[] = [
  { id: 'bright-white', name: 'Bright White Clear-Coat', price: 0, hex: '#FFFFFF' },
  { id: 'diamond-black', name: 'Diamond Black Crystal Pearl-Coat', price: 595, hex: '#000000' },
  { id: 'silver-zynth', name: 'Silver Zynith', price: 595, hex: '#C0C0C0' },
  { id: 'velvet-red', name: 'Velvet Red Pearl-Coat', price: 595, hex: '#8B0000' },
  { id: 'grey-metallic', name: 'Baltic Gray Metallic Clear-Coat', price: 595, hex: '#5b5d63' }
];

export interface WheelOption {
  id: string;
  name: string;
  price: number;
  image: string;
}

export const wheelOptions: WheelOption[] = [
  {
    id: '18-inch',
    name: '18-Inch x 8.0-Inch Fully-Painted Alum Wheels',
    price: 0,
    image: '/images/wheel-18.png'
  },
  {
    id: '20-inch',
    name: '20-Inch x 8.5-Inch Machined/Painted Alum Wheels',
    price: 1495,
    image: '/images/wheel-20.png'
  }
];

export interface InteriorOption {
  id: string;
  name: string;
  colorName: string;
  price: number;
  hex: string;
  image: string;
}

export const interiorOptions: InteriorOption[] = [
  {
    id: 'global-black',
    name: 'Cloth Seats',
    colorName: 'Global Black Interior Color',
    price: 0,
    hex: '#111111',
    image: '/images/interior-black.png'
  },
  {
    id: 'global-black-leather',
    name: 'Capri Leatherette / Axis II Seats',
    colorName: 'Global Black Interior Color',
    price: 1295,
    hex: '#1a1a1a',
    image: '/images/interior-black.png'
  },
  {
    id: 'wicker-beige',
    name: 'Capri Leatherette / Axis II Seats',
    colorName: 'Global Black / Wicker Beige',
    price: 1295,
    hex: '#d4c5b9',
    image: '/images/interior-black.png'
  }
];

export interface PackageOption {
  id: string;
  name: string;
  price: number;
  description: string;
  popular: boolean;
}

export const packageOptions: PackageOption[] = [
  {
    id: 'trailer-tow',
    name: 'Trailer Tow Package',
    price: 995,
    description: 'Class IV Receiver-Hitch, Trailer-Hitch Zoom, Heavy-Duty Engine Cooling.',
    popular: true
  },
  {
    id: 'luxury-tech',
    name: 'Luxury Tech Group I',
    price: 1795,
    description: 'Heated Front Seats, Heated Steering Wheel, Power Liftgate, Remote-Start System.',
    popular: false
  },
  {
    id: 'advanced-protech',
    name: 'Advanced ProTech Group II',
    price: 2295,
    description: 'Intersection Collision-Assist System, Night Vision w/ Pedestrian and Animal Detection, Surround View Camera System.',
    popular: true
  }
];

export const powertrainOptions = [
  {
    id: 'v6',
    name: '3.6L V6 24V VVT Engine with Stop/Start',
    price: 0,
    description: '293 hp and 260 lb-ft of torque'
  },
  {
    id: 'v8',
    name: '5.7L V8 HEMI® MDS VVT Engine',
    price: 3995,
    description: '357 hp and 390 lb-ft of torque'
  },
  {
    id: '4xe',
    name: '2.0L I4 DOHC DI Turbo PHEV Engine',
    price: 5495,
    description: '375 hp and 470 lb-ft of torque (PHEV)'
  }
];

export const transmissionOptions = [
  {
    id: '8-speed',
    name: '8-Speed Automatic 850RE Transmission',
    price: 0,
    description: 'Standard automatic transmission'
  },
  {
    id: '8-speed-phev',
    name: '8-Speed Automatic 8P75PH PHEV Transmission',
    price: 0,
    description: 'Included with 4xe powertrain'
  }
];
