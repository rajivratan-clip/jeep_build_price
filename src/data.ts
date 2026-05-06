export type DoorType = '2-Door' | '4-Door';

export interface VehicleModel {
  id: string;
  name: string;
  basePrice: number;
  baseLease: number;
  availableDoors: DoorType[];
  image: string;
  images?: Record<string, string>;
}

export const vehicleModels: VehicleModel[] = [
  {
    id: 'sport',
    name: 'Sport',
    basePrice: 39040,
    baseLease: 400,
    availableDoors: ['2-Door', '4-Door'],
    image: '/sports/iris.avif',
    images: {
      'bright-white': '/sports/iris.avif',
      'firecracker-red': '/sports/red.avif',
      'hydro-blue': '/sports/blue.avif',
      '41-green': '/sports/green.avif',
      'anvil': '/sports/grey.avif',
      'black': '/sports/black.avif'
    }
  },
  {
    id: 'sport-s',
    name: 'Sport S',
    basePrice: 41440,
    baseLease: 430,
    availableDoors: ['2-Door', '4-Door'],
    image: '/sports/red.avif',
    images: {
      'bright-white': '/sports/iris.avif',
      'firecracker-red': '/sports/red.avif',
      'hydro-blue': '/sports/blue.avif',
      '41-green': '/sports/green.avif',
      'anvil': '/sports/grey.avif',
      'black': '/sports/black.avif'
    }
  },
  {
    id: 'willys',
    name: 'Willys',
    basePrice: 45635,
    baseLease: 460,
    availableDoors: ['2-Door', '4-Door'],
    image: '/willyz/black.avif',
    images: {
      'bright-white': '/willyz/white.avif',
      'firecracker-red': '/willyz/red.avif',
      'hydro-blue': '/willyz/blue.avif',
      '41-green': '/willyz/olive.avif',
      'anvil': '/willyz/bluishgrey.avif',
      'black': '/willyz/black.avif'
    }
  },
  {
    id: '85th-anniversary',
    name: '85th Anniversary Edition',
    basePrice: 47240,
    baseLease: 480,
    availableDoors: ['4-Door'],
    image: '/anniversary edition/black.avif',
    images: {
      'bright-white': '/anniversary edition/white.avif',
      'firecracker-red': '/anniversary edition/white.avif',
      'hydro-blue': '/anniversary edition/black.avif',
      '41-green': '/anniversary edition/black.avif',
      'anvil': '/anniversary edition/grey.avif',
      'black': '/anniversary edition/black.avif'
    }
  },
  {
    id: 'willys-41',
    name: "Willys '41",
    basePrice: 49335,
    baseLease: 490,
    availableDoors: ['4-Door'],
    image: '/willyz/olive.avif',
    images: {
      'bright-white': '/willyz/white.avif',
      'firecracker-red': '/willyz/red.avif',
      'hydro-blue': '/willyz/blue.avif',
      '41-green': '/willyz/olive.avif',
      'anvil': '/willyz/bluishgrey.avif',
      'black': '/willyz/black.avif'
    }
  },
  {
    id: 'sahara',
    name: 'Sahara',
    basePrice: 48910,
    baseLease: 500,
    availableDoors: ['4-Door'],
    image: '/sports/violet.avif',
    images: {
      'bright-white': '/sports/iris.avif',
      'firecracker-red': '/sports/red.avif',
      'hydro-blue': '/sports/blue.avif',
      '41-green': '/sports/green.avif',
      'anvil': '/sports/grey.avif',
      'black': '/sports/black.avif'
    }
  },
  {
    id: 'rubicon',
    name: 'Rubicon',
    basePrice: 50535,
    baseLease: 530,
    availableDoors: ['2-Door', '4-Door'],
    image: '/Rubicon/black.avif',
    images: {
      'bright-white': '/Rubicon/white.avif',
      'firecracker-red': '/Rubicon/red.avif',
      'hydro-blue': '/Rubicon/blue.avif',
      '41-green': '/Rubicon/olive.avif',
      'anvil': '/Rubicon/blueishgrey.avif',
      'black': '/Rubicon/black.avif'
    }
  },
  {
    id: 'rubicon-x',
    name: 'Rubicon X',
    basePrice: 61230,
    baseLease: 600,
    availableDoors: ['2-Door', '4-Door'],
    image: '/Rubicon/white.avif',
    images: {
      'bright-white': '/Rubicon/white.avif',
      'firecracker-red': '/Rubicon/red.avif',
      'hydro-blue': '/Rubicon/blue.avif',
      '41-green': '/Rubicon/olive.avif',
      'anvil': '/Rubicon/blueishgrey.avif',
      'black': '/Rubicon/black.avif'
    }
  },
  {
    id: 'moab-392',
    name: 'Moab 392',
    basePrice: 79995,
    baseLease: 800,
    availableDoors: ['4-Door'],
    image: '/Moab/black.avif',
    images: {
      'bright-white': '/Moab/white.avif',
      'firecracker-red': '/Moab/red.avif',
      'hydro-blue': '/Moab/blue.avif',
      '41-green': '/Moab/olive green.avif',
      'anvil': '/Moab/grey.avif',
      'black': '/Moab/black.avif'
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
  { id: 'firecracker-red', name: 'Firecracker Red Clear-Coat', price: 0, hex: '#D92128' },
  { id: 'hydro-blue', name: 'Hydro Blue Pearl-Coat', price: 0, hex: '#00509D' },
  { id: '41-green', name: "'41 Exterior Paint", price: 595, hex: '#4A5D23' },
  { id: 'anvil', name: 'Anvil Clear-Coat', price: 595, hex: '#737B82' },
  { id: 'black', name: 'Black Clear-Coat', price: 595, hex: '#000000' }
];

export interface WheelOption {
  id: string;
  name: string;
  price: number;
  image: string;
}

export const wheelOptions: WheelOption[] = [
  {
    id: '17-inch-black-steel',
    name: '17-Inch x 7.5-Inch Black Steel Styled Wheels',
    price: 0,
    image: '/images/wheel_black_steel.png'
  },
  {
    id: '17-inch-gray',
    name: '17-Inch x 7.5-Inch Gray Wheels',
    price: 595,
    image: '/images/wheel_gray_alloy.png'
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
    id: 'cloth-low-back-bucket',
    name: 'Cloth Low-Back Bucket Seats',
    colorName: 'Black Interior Color',
    price: 0,
    hex: '#111111',
    image: '/images/interior_black_cloth.png'
  },
  {
    id: 'cloth-plaid-insert',
    name: 'Cloth Seat with Plaid Insert and Tag',
    colorName: 'Black Interior Color',
    price: 0,
    hex: '#1a1a1a',
    image: '/images/interior_plaid.png'
  }
];

export interface PackageOption {
  id: string;
  name: string;
  price: number;
  description: string;
  popular: boolean;
  category?: string;
  tab?: 'exterior' | 'interior' | 'packages';
  image?: string;
}

export const packageOptions: PackageOption[] = [
  { id: 'trailer-tow', name: 'Trailer Tow and Auxiliary Switch Group', price: 995, description: '', popular: true, category: 'Load & Towing Groups', tab: 'packages' },
  { id: 'doors-off-mirror', name: 'Doors-Off Mirror Kit by Mopar®', price: 195, description: '', popular: false, category: 'Exterior Mirrors', tab: 'exterior' },
  { id: 'satin-black-grille', name: 'Satin-Black Grille by Mopar®', price: 395, description: '', popular: false, category: 'Grilles', tab: 'exterior' },
  { id: '1941-hood-graphic', name: '"1941" Hood Graphic by Mopar®', price: 245, description: '', popular: false, category: 'Stripes & Decals', tab: 'exterior' },
  { id: 'american-flag-hood', name: '"American Flag" Hood Graphic by Mopar®', price: 245, description: '', popular: false, category: 'Stripes & Decals', tab: 'exterior' },
  { id: 'lower-body-graphic', name: 'Lower Body Side Graphic by Mopar®', price: 245, description: '', popular: false, category: 'Stripes & Decals', tab: 'exterior' },
  { id: 'upper-body-graphic', name: 'Upper Body Side Graphic by Mopar®', price: 245, description: '', popular: false, category: 'Stripes & Decals', tab: 'exterior' },
  { id: 'black-fuel-door', name: 'Black Fuel-Filler Door by Mopar®', price: 145, description: '', popular: true, category: 'Exterior Design', tab: 'exterior' },
  { id: 'hinge-gate-reinforcement', name: 'Hinge-Gate Reinforcement by Mopar®', price: 675, description: '', popular: false, category: 'Doors', tab: 'exterior' },
  { id: 'black-tubular-steps', name: 'Black Tubular Side Steps by Mopar®', price: 725, description: '', popular: true, category: 'Side Steps & Running Boards', tab: 'exterior' },
  { id: 'chrome-tubular-steps', name: 'Chrome Tubular Side Steps by Mopar®', price: 895, description: '', popular: false, category: 'Side Steps & Running Boards', tab: 'exterior' },
  { id: 'rock-slider-steps', name: 'Heavy-Duty Rock Slider with Step Assist by Mopar®', price: 1050, description: '', popular: false, category: 'Side Steps & Running Boards', tab: 'exterior' },
  { id: 'mesh-sunbonnet', name: 'Mesh Sunbonnet Top by Mopar®', price: 195, description: '', popular: false, category: 'Tops', tab: 'exterior' },
  { id: 'solid-sunbonnet', name: 'Solid Sunbonnet Top by Mopar®', price: 295, description: '', popular: false, category: 'Tops', tab: 'exterior' },
  { id: 'sunrider-hardtop', name: 'Sunrider® for Hardtop by Mopar®', price: 945, description: '', popular: false, category: 'Tops', tab: 'exterior', image: '/images/top_sunrider.png' },
  { id: 'black-3piece-hardtop', name: 'Black 3-Piece Hard Top', price: 1895, description: '', popular: true, category: 'Tops', tab: 'exterior', image: '/images/top_hardtop.png' },
  { id: 'deep-tint-windows', name: 'Deep-Tint Sunscreen Windows', price: 595, description: '', popular: true, category: 'Glass', tab: 'exterior' },
  { id: 'windshield-tie-down', name: 'Windshield Tie-Down by Mopar®', price: 40, description: '', popular: false, category: 'Consoles & Storage', tab: 'interior' },
  { id: 'cargo-tub-liner', name: 'Cargo Tub Liner by Mopar®', price: 45, description: '', popular: false, category: 'Consoles & Storage', tab: 'interior' },
  { id: 'all-weather-mats', name: 'All-Weather Floor Mats by Mopar®', price: 170, description: '', popular: true, category: 'Floor Mats', tab: 'interior' },
  { id: 'heavy-duty-flooring', name: 'Heavy-Duty Full-Flooring System by Mopar®', price: 995, description: '', popular: false, category: 'Interior Design', tab: 'interior' },
  { id: 'plastic-door-sill', name: 'Plastic Door Sill Guards by Mopar®', price: 125, description: '', popular: false, category: 'Additional Interior Features', tab: 'interior' },
  { id: 'jeep-trail-rated-kit', name: 'Jeep Trail-Rated Kit', price: 195, description: '', popular: false, category: 'Additional Interior Features', tab: 'interior' },
  { id: 'stainless-door-sill', name: 'Stainless Door Sill Guards by Mopar®', price: 195, description: '', popular: false, category: 'Additional Interior Features', tab: 'interior' },
  { id: 'multi-function-accessory-rail', name: 'Multi-Function Accessory Rail by Mopar®', price: 275, description: '', popular: false, category: 'Additional Interior Features', tab: 'interior' },
  { id: 'black-perf-leather', name: 'Black Perforated Leather by Mopar®', price: 1995, description: '', popular: false, category: 'Additional Interior Features', tab: 'interior' },
  { id: 'black-stitched-leather', name: 'Black Stitched Leather by Mopar®', price: 1995, description: '', popular: false, category: 'Additional Interior Features', tab: 'interior' }
];

export const powertrainOptions = [
  {
    id: 'v6',
    name: '3.6L V6 24V VVT Engine with Stop/Start',
    price: 0,
    description: 'Standard',
    image: '/images/engine_v6.png'
  },
  {
    id: 'i4-turbo',
    name: '2.0L I4 DOHC DI Turbo Engine with Stop/Start',
    price: 0,
    description: 'Alternative Option',
    image: '/images/engine_i4.png'
  }
];

export const transmissionOptions = [
  {
    id: '6-speed-manual',
    name: '6-Speed Manual Transmission',
    price: 0,
    description: 'Standard manual transmission'
  },
  {
    id: '8-speed-auto',
    name: '8-Speed Automatic 850RE Transmission',
    price: 3000,
    description: 'Optional automatic transmission',
    image: '/images/transmission_auto.png'
  }
];
