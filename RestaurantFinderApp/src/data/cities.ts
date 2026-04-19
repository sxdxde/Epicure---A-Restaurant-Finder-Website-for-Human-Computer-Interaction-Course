import type { CityData, ArcPair } from '../types';

// City data for the globe visualization
// Color psychology: each cuisine has a signature hue (see hci_exam_reference.txt P8)
export const CITIES: CityData[] = [
  { name: 'Tokyo',        lat: 35.68,  lon: 139.65, cuisine: 'Japanese',       color: '#FF6B35', country: 'Japan'     },
  { name: 'Paris',        lat: 48.86,  lon:   2.35, cuisine: 'French',         color: '#4ECDC4', country: 'France'    },
  { name: 'Mumbai',       lat: 19.08,  lon:  72.88, cuisine: 'Indian',         color: '#FFD700', country: 'India'     },
  { name: 'New York',     lat: 40.71,  lon: -74.01, cuisine: 'American',       color: '#4D96FF', country: 'USA'       },
  { name: 'Mexico City',  lat: 19.43,  lon: -99.13, cuisine: 'Mexican',        color: '#A29BFE', country: 'Mexico'    },
  { name: 'Rome',         lat: 41.90,  lon:  12.50, cuisine: 'Italian',        color: '#FF6B6B', country: 'Italy'     },
  { name: 'Bangkok',      lat: 13.76,  lon: 100.50, cuisine: 'Thai',           color: '#2ED573', country: 'Thailand'  },
  { name: 'London',       lat: 51.51,  lon:  -0.13, cuisine: 'Mediterranean',  color: '#74B9FF', country: 'UK'        },
  { name: 'Beijing',      lat: 39.90,  lon: 116.41, cuisine: 'Chinese',        color: '#FF4757', country: 'China'     },
  { name: 'São Paulo',    lat: -23.55, lon: -46.63, cuisine: 'Brazilian',      color: '#55EFC4', country: 'Brazil'    },
  { name: 'Istanbul',     lat: 41.01,  lon:  28.95, cuisine: 'Turkish',        color: '#E67E22', country: 'Turkey'    },
  { name: 'Seoul',        lat: 37.57,  lon: 126.98, cuisine: 'Korean',         color: '#1ABC9C', country: 'Korea'     },
  { name: 'Athens',       lat: 37.98,  lon:  23.73, cuisine: 'Greek',          color: '#3498DB', country: 'Greece'    },
  { name: 'Beirut',       lat: 33.89,  lon:  35.50, cuisine: 'Middle Eastern', color: '#E55039', country: 'Lebanon'   },
  { name: 'Barcelona',    lat: 41.39,  lon:   2.16, cuisine: 'Mediterranean',  color: '#F39C12', country: 'Spain'     },
  { name: 'Sydney',       lat: -33.87, lon: 151.21, cuisine: 'Mediterranean',  color: '#6C5CE7', country: 'Australia' },
  { name: 'Dubai',        lat: 25.20,  lon:  55.27, cuisine: 'Middle Eastern', color: '#C0A060', country: 'UAE'       },
];

// Arc pairs: cultural cuisine flows visualised on the globe
// Represents cuisine styles that have spread internationally
export const ARC_PAIRS: ArcPair[] = [
  { from: 'Tokyo',       to: 'New York',    color: '#FF6B35' },
  { from: 'New York',    to: 'London',      color: '#4D96FF' },
  { from: 'Paris',       to: 'New York',    color: '#4ECDC4' },
  { from: 'Mumbai',      to: 'London',      color: '#FFD700' },
  { from: 'Rome',        to: 'New York',    color: '#FF6B6B' },
  { from: 'Rome',        to: 'São Paulo',   color: '#FF6B6B' },
  { from: 'Beijing',     to: 'New York',    color: '#FF4757' },
  { from: 'Beijing',     to: 'Sydney',      color: '#FF4757' },
  { from: 'Seoul',       to: 'New York',    color: '#1ABC9C' },
  { from: 'Bangkok',     to: 'London',      color: '#2ED573' },
  { from: 'Mexico City', to: 'New York',    color: '#A29BFE' },
  { from: 'Istanbul',    to: 'London',      color: '#E67E22' },
  { from: 'Athens',      to: 'New York',    color: '#3498DB' },
  { from: 'Tokyo',       to: 'Seoul',       color: '#FF6B35' },
  { from: 'Paris',       to: 'Istanbul',    color: '#4ECDC4' },
  { from: 'Mumbai',      to: 'Sydney',      color: '#FFD700' },
  { from: 'São Paulo',   to: 'New York',    color: '#55EFC4' },
  { from: 'Barcelona',   to: 'New York',    color: '#F39C12' },
  { from: 'Beirut',      to: 'London',      color: '#E55039' },
  { from: 'Sydney',      to: 'London',      color: '#6C5CE7' },
  { from: 'Tokyo',       to: 'Paris',       color: '#FF6B35' },
  { from: 'Beijing',     to: 'London',      color: '#FF4757' },
  { from: 'Rome',        to: 'London',      color: '#FF6B6B' },
  { from: 'Istanbul',    to: 'New York',    color: '#E67E22' },
];
