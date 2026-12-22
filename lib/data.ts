export type Batch = {
  id: string;
  title: string;
  cropName: string;
  category: string;
  image: string;
  district: string;
  harvestDate: string;
  pricePerKg: number;
  availableKg: number;
  totalKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  farmName: string;
  operatorName: string;
  status: 'open' | 'dispatched' | 'delivered' | 'cancelled';
  description: string;
};

export const openBatches: Batch[] = [
  {
    id: 'b1',
    title: 'Rajshahi Himsagar Mango, Early Harvest',
    cropName: 'Himsagar Mango',
    category: 'Fruit',
    image: '/Frame04.png',
    district: 'Rajshahi',
    harvestDate: '2026-06-10',
    pricePerKg: 120,
    availableKg: 850,
    totalKg: 2000,
    minOrderKg: 5,
    deliveryCharge: 80,
    farmName: 'Barind Mango Growers',
    operatorName: 'Abdul Karim',
    status: 'open',
    description: 'Sweet, fiberless Himsagar mangoes harvested at peak ripeness and packed directly from the orchard.',
  },
  {
    id: 'b2',
    title: 'Dinajpur Kataribhog Rice, New Season',
    cropName: 'Kataribhog Rice',
    category: 'Rice & Grain',
    image: '/Frame01.png',
    district: 'Dinajpur',
    harvestDate: '2026-07-05',
    pricePerKg: 110,
    availableKg: 1200,
    totalKg: 1500,
    minOrderKg: 10,
    deliveryCharge: 100,
    farmName: 'Dinajpur Grain Collective',
    operatorName: 'Shamsul Haque',
    status: 'open',
    description: 'Aromatic Kataribhog rice grown with natural practices and cleaned before delivery.',
  },
  {
    id: 'b3',
    title: 'Pabna Summer Lychee, Premium Grade',
    cropName: 'Bombai Lychee',
    category: 'Fruit',
    image: '/Frame03.png',
    district: 'Pabna',
    harvestDate: '2026-05-28',
    pricePerKg: 180,
    availableKg: 320,
    totalKg: 800,
    minOrderKg: 5,
    deliveryCharge: 90,
    farmName: 'Ishwardi Fruit Hub',
    operatorName: 'Rafiqul Islam',
    status: 'open',
    description: 'Juicy Bombai lychees with careful hand-picking and same-week delivery after harvest.',
  },
  {
    id: 'b4',
    title: 'Sundarbans Natural Honey, Spring Batch',
    cropName: 'Sundarbans Honey',
    category: 'Honey & Dairy',
    image: '/Frame02.png',
    district: 'Satkhira',
    harvestDate: '2026-05-20',
    pricePerKg: 950,
    availableKg: 95,
    totalKg: 200,
    minOrderKg: 1,
    deliveryCharge: 70,
    farmName: 'Sundarban Mouals',
    operatorName: 'Mizanur Rahman',
    status: 'open',
    description: 'Raw, unprocessed Sundarbans honey collected by local mouals with traceable batch info.',
  },
  {
    id: 'b5',
    title: 'Jessore Summer Vegetables Mixed Box',
    cropName: 'Seasonal Vegetables',
    category: 'Vegetable',
    image: '/Frame02.png',
    district: 'Jessore',
    harvestDate: '2026-05-15',
    pricePerKg: 60,
    availableKg: 500,
    totalKg: 1000,
    minOrderKg: 5,
    deliveryCharge: 60,
    farmName: 'Jessore Agro Cooperative',
    operatorName: 'Nasrin Akter',
    status: 'open',
    description: 'A fresh mix of seasonal vegetables grown by local farmers and sorted for city delivery.',
  },
  {
    id: 'b6',
    title: 'Bogra Deshi Katla, River Fresh',
    cropName: 'Deshi Katla Fish',
    category: 'Fish',
    image: '/Frame01.png',
    district: 'Bogra',
    harvestDate: '2026-05-18',
    pricePerKg: 420,
    availableKg: 140,
    totalKg: 300,
    minOrderKg: 2,
    deliveryCharge: 120,
    farmName: 'Bogra River Fishers',
    operatorName: 'Habibur Rahman',
    status: 'open',
    description: 'Freshly harvested river Katla with clean handling and chilled transport after dispatch.',
  },
];

export const categories = ['Fruit', 'Vegetable', 'Rice & Grain', 'Fish', 'Honey & Dairy', 'Spice'];