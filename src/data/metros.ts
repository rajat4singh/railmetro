export interface Metro {
  id: string;
  name: string;
  city: string;
  color: string;
  gradient: string;
  icon: string;
  logo: string;
  description: string;
  totalStations: number;
  totalLines: number;
  operationalSince: number;
}

export const metros: Metro[] = [
  {
    id: 'delhi',
    name: 'Delhi Metro',
    city: 'Delhi',
    color: '#dc2626',
    gradient: 'from-red-500 to-red-700',
    icon: '🚇',
    logo: '/metro logos/optimized/delhi-metro-logo-medium.png',
    description: 'India\'s largest metro network connecting NCR',
    totalStations: 286,
    totalLines: 12,
    operationalSince: 2002
  },
  {
    id: 'mumbai',
    name: 'Mumbai Metro',
    city: 'Mumbai',
    color: '#2563eb',
    gradient: 'from-blue-500 to-blue-700',
    icon: '🚊',
    logo: '/metro logos/optimized/mumbai-metro-logo-medium.png',
    description: 'Rapid transit system serving Mumbai metropolitan area',
    totalStations: 12,
    totalLines: 1,
    operationalSince: 2014
  },
  {
    id: 'bangalore',
    name: 'Bangalore Metro',
    city: 'Bangalore',
    color: '#7c3aed',
    gradient: 'from-purple-500 to-purple-700',
    icon: '🚈',
    logo: '/metro logos/optimized/bangalore-metro-logo-medium.png',
    description: 'Namma Metro serving Silicon Valley of India',
    totalStations: 66,
    totalLines: 2,
    operationalSince: 2011
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad Metro',
    city: 'Hyderabad',
    color: '#059669',
    gradient: 'from-emerald-500 to-emerald-700',
    icon: '🚝',
    logo: '/metro logos/optimized/hyderabad-metro-logo-medium.png',
    description: 'L&T Metro Rail connecting Cyberabad',
    totalStations: 57,
    totalLines: 3,
    operationalSince: 2017
  },
  {
    id: 'kolkata',
    name: 'Kolkata Metro',
    city: 'Kolkata',
    color: '#ea580c',
    gradient: 'from-orange-500 to-orange-700',
    icon: '🚇',
    logo: '/metro logos/optimized/kolkata-metro-logo-medium.png',
    description: 'India\'s first metro system',
    totalStations: 34,
    totalLines: 2,
    operationalSince: 1984
  },
  {
    id: 'chennai',
    name: 'Chennai Metro',
    city: 'Chennai',
    color: '#0891b2',
    gradient: 'from-cyan-500 to-cyan-700',
    icon: '🚊',
    logo: '/metro logos/optimized/chennai-metro-logo-medium.png',
    description: 'Rapid transit system for Chennai city',
    totalStations: 32,
    totalLines: 2,
    operationalSince: 2015
  },
  {
    id: 'kochi',
    name: 'Kochi Metro',
    city: 'Kochi',
    color: '#16a34a',
    gradient: 'from-green-500 to-green-700',
    icon: '🚈',
    logo: '/metro logos/optimized/kochi-metro-logo-medium.png',
    description: 'First metro in Kerala state',
    totalStations: 22,
    totalLines: 1,
    operationalSince: 2017
  },
  {
    id: 'jaipur',
    name: 'Jaipur Metro',
    city: 'Jaipur',
    color: '#db2777',
    gradient: 'from-pink-500 to-pink-700',
    icon: '🚝',
    logo: '/metro logos/optimized/jaipur-metro-logo-medium.png',
    description: 'Pink City\'s rapid transit system',
    totalStations: 11,
    totalLines: 1,
    operationalSince: 2015
  },
  {
    id: 'lucknow',
    name: 'Lucknow Metro',
    city: 'Lucknow',
    color: '#7c2d12',
    gradient: 'from-amber-600 to-amber-800',
    icon: '🚊',
    logo: '/metro logos/optimized/lucknow-metro-logo-medium.png',
    description: 'Nawabs\' city metro system',
    totalStations: 22,
    totalLines: 1,
    operationalSince: 2017
  },
  {
    id: 'ahmedabad',
    name: 'Ahmedabad Metro',
    city: 'Ahmedabad',
    color: '#0d9488',
    gradient: 'from-teal-500 to-teal-700',
    icon: '🚈',
    logo: '/metro logos/optimized/ahmedabad-metro-logo-medium.png',
    description: 'Gujarat\'s first metro system',
    totalStations: 32,
    totalLines: 2,
    operationalSince: 2019
  },
  {
    id: 'pune',
    name: 'Pune Metro',
    city: 'Pune',
    color: '#9333ea',
    gradient: 'from-violet-500 to-violet-700',
    icon: '🚇',
    logo: '/metro logos/optimized/pune-metro-logo-medium.png',
    description: 'Maharashtra\'s IT hub metro',
    totalStations: 31,
    totalLines: 2,
    operationalSince: 2022
  },
  {
    id: 'nagpur',
    name: 'Nagpur Metro',
    city: 'Nagpur',
    color: '#dc2626',
    gradient: 'from-red-400 to-red-600',
    icon: '🚊',
    logo: '/metro logos/optimized/nagpur-metro-logo-medium.png',
    description: 'Orange City\'s metro network',
    totalStations: 40,
    totalLines: 2,
    operationalSince: 2019
  },
  {
    id: 'kanpur',
    name: 'Kanpur Metro',
    city: 'Kanpur',
    color: '#1d4ed8',
    gradient: 'from-blue-600 to-blue-800',
    icon: '🚝',
    logo: '/metro logos/optimized/kanpur-metro-logo-medium.png',
    description: 'UP\'s industrial city metro',
    totalStations: 32,
    totalLines: 1,
    operationalSince: 2021
  },
  {
    id: 'patna',
    name: 'Patna Metro',
    city: 'Patna',
    color: '#059669',
    gradient: 'from-emerald-400 to-emerald-600',
    icon: '🚈',
    logo: '/metro logos/optimized/patna-metro-logo-medium.png',
    description: 'Bihar\'s capital metro system',
    totalStations: 25,
    totalLines: 2,
    operationalSince: 2024
  },
  {
    id: 'agra',
    name: 'Agra Metro',
    city: 'Agra',
    color: '#7c3aed',
    gradient: 'from-purple-400 to-purple-600',
    icon: '🚇',
    logo: '/metro logos/optimized/agra-metro-logo-medium.png',
    description: 'Taj City\'s metro network',
    totalStations: 29,
    totalLines: 2,
    operationalSince: 2023
  },
  {
    id: 'noida',
    name: 'Noida Metro',
    city: 'Noida',
    color: '#0891b2',
    gradient: 'from-cyan-400 to-cyan-600',
    icon: '🚊',
    logo: '/metro logos/optimized/noida-metro-logo-medium.png',
    description: 'Aqua Line connecting Noida-Greater Noida',
    totalStations: 21,
    totalLines: 1,
    operationalSince: 2019
  },
  {
    id: 'surat',
    name: 'Surat Metro',
    city: 'Surat',
    color: '#ea580c',
    gradient: 'from-orange-400 to-orange-600',
    icon: '🚝',
    logo: '/metro logos/optimized/surat-metro-logo-medium.png',
    description: 'Diamond City\'s upcoming metro',
    totalStations: 38,
    totalLines: 2,
    operationalSince: 2025
  },
  {
    id: 'bhopal',
    name: 'Bhopal Metro',
    city: 'Bhopal',
    color: '#16a34a',
    gradient: 'from-green-400 to-green-600',
    icon: '🚈',
    logo: '/metro logos/optimized/bhopal-metro-logo-medium.png',
    description: 'City of Lakes metro system',
    totalStations: 23,
    totalLines: 2,
    operationalSince: 2024
  }
];

export const getMetroById = (id: string): Metro | undefined => {
  return metros.find(metro => metro.id === id);
};

export const getMetrosByCity = (city: string): Metro[] => {
  return metros.filter(metro => metro.city.toLowerCase().includes(city.toLowerCase()));
};