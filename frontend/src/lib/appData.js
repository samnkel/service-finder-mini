const STORAGE_KEYS = {
  user: 'service-finder:user',
  users: 'service-finder:users',
  services: 'service-finder:services',
  suggestions: 'service-finder:suggestions',
  savedServices: 'service-finder:saved-services',
};

const SERVICES_DATA_VERSION = 2;

export const defaultUsers = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
  },
];

export const defaultServices = [
  {
    id: 1,
    name: 'Johannesburg General Hospital',
    type: 'Hospital',
    address: 'Baragwanath Road, Soweto, Johannesburg, Gauteng',
    hours: '24/7',
    phone: '+27 11 933 8000',
    status: 'approved',
    lat: -26.307500,
    lng: 27.932900,
  },
  {
    id: 2,
    name: 'Cape Town Central Clinic',
    type: 'Clinic',
    address: '15 Long Street, Cape Town, Western Cape',
    hours: '8:00 AM - 6:00 PM',
    phone: '+27 21 234 5678',
    status: 'approved',
    lat: -33.924869,
    lng: 18.424055,
  },
  {
    id: 3,
    name: 'Durban Community Shelter',
    type: 'Shelter',
    address: '3 Beach Road, Durban, KwaZulu-Natal',
    hours: '24/7',
    phone: '+27 31 345 6789',
    status: 'approved',
    lat: -29.858681,
    lng: 31.021840,
  },
  {
    id: 4,
    name: 'Pretoria Public Library',
    type: 'Library',
    address: '120 Church Street, Pretoria, Gauteng',
    hours: '8:00 AM - 8:00 PM',
    phone: '+27 12 345 6789',
    status: 'approved',
    lat: -25.747868,
    lng: 28.229271,
  },
  {
    id: 5,
    name: 'Gqeberha Health Centre',
    type: 'Clinic',
    address: '45 Port Road, Gqeberha, Eastern Cape',
    hours: '8:00 AM - 6:00 PM',
    phone: '+27 41 456 7890',
    status: 'approved',
    lat: -33.958101,
    lng: 25.602188,
  },
  {
    id: 6,
    name: 'Tygerberg Hospital',
    type: 'Hospital',
    address: 'Francie van Zijl Drive, Parow, Cape Town, Western Cape',
    hours: '24/7',
    phone: '+27 21 938 9111',
    status: 'approved',
    lat: -33.915400,
    lng: 18.633500,
  },
  {
    id: 7,
    name: 'Chris Hani Baragwanath Academic Hospital',
    type: 'Hospital',
    address: 'Baragwanath Road, Soweto, Johannesburg, Gauteng',
    hours: '24/7',
    phone: '+27 11 933 8000',
    status: 'approved',
    lat: -26.307500,
    lng: 27.932900,
  },
  {
    id: 8,
    name: 'Athlone Police Station',
    type: 'Police Station',
    address: '14 Central Avenue, Athlone, Cape Town, Western Cape',
    hours: '24/7',
    phone: '+27 21 633 1000',
    status: 'approved',
    lat: -33.932900,
    lng: 18.501500,
  },
  {
    id: 9,
    name: 'Randburg Police Station',
    type: 'Police Station',
    address: '72 Bram Fischer Drive, Randburg, Johannesburg, Gauteng',
    hours: '24/7',
    phone: '+27 11 760 5350',
    status: 'approved',
    lat: -26.100000,
    lng: 28.028000,
  },
  {
    id: 10,
    name: 'Pretoria South Clinic',
    type: 'Clinic',
    address: '216 Nellmapius Drive, Pretoria South, Gauteng',
    hours: '8:00 AM - 5:00 PM',
    phone: '+27 12 356 7200',
    status: 'approved',
    lat: -25.832700,
    lng: 28.265700,
  },
  {
    id: 11,
    name: 'Bloemfontein City Library',
    type: 'Library',
    address: 'England Street, Bloemfontein, Free State',
    hours: '8:00 AM - 5:00 PM',
    phone: '+27 51 401 9400',
    status: 'approved',
    lat: -29.118300,
    lng: 26.214700,
  },
  {
    id: 12,
    name: 'Polokwane Community Clinic',
    type: 'Clinic',
    address: '21 Market Street, Polokwane, Limpopo',
    hours: '8:00 AM - 5:00 PM',
    phone: '+27 15 290 4000',
    status: 'approved',
    lat: -23.895800,
    lng: 29.465800,
  },
  {
    id: 13,
    name: 'Tshwane Social Development Office',
    type: 'Social Development Office',
    address: '346 Willie Straat, Pretoria, Gauteng',
    hours: '8:00 AM - 4:00 PM',
    phone: '+27 12 394 9700',
    status: 'approved',
    lat: -25.746000,
    lng: 28.188400,
  },
  {
    id: 14,
    name: 'Kimberley Provincial Hospital',
    type: 'Hospital',
    address: 'De Beers Avenue, Kimberley, Northern Cape',
    hours: '24/7',
    phone: '+27 53 838 3000',
    status: 'approved',
    lat: -28.728100,
    lng: 24.754200,
  },
  {
    id: 15,
    name: 'Nelspruit Public Library',
    type: 'Library',
    address: '91 Samora Machel Drive, Nelspruit, Mpumalanga',
    hours: '8:00 AM - 5:00 PM',
    phone: '+27 13 759 1000',
    status: 'approved',
    lat: -25.470000,
    lng: 30.980000,
  },
  {
    id: 16,
    name: 'East London Community Health Centre',
    type: 'Health Centre',
    address: '76 Oxford Street, East London, Eastern Cape',
    hours: '8:00 AM - 5:00 PM',
    phone: '+27 43 708 4100',
    status: 'approved',
    lat: -33.015300,
    lng: 27.911600,
  },
  {
    id: 17,
    name: 'Mthatha Shelter and Support',
    type: 'Shelter',
    address: '43 Hintsa Street, Mthatha, Eastern Cape',
    hours: '24/7',
    phone: '+27 47 531 2200',
    status: 'approved',
    lat: -31.588900,
    lng: 28.783600,
  },
  {
    id: 18,
    name: 'Soweto Community Care Clinic',
    type: 'Clinic',
    address: '102 Klipspruit Valley Road, Soweto, Gauteng',
    hours: '8:00 AM - 4:00 PM',
    phone: '+27 11 987 6200',
    status: 'approved',
    lat: -26.268200,
    lng: 27.854000,
  },
  {
    id: 19,
    name: 'Soweto Police Station',
    type: 'Police Station',
    address: '95 Moema Street, Orlando West, Soweto, Gauteng',
    hours: '24/7',
    phone: '+27 11 990 6000',
    status: 'approved',
    lat: -26.279500,
    lng: 27.846000,
  },
  {
    id: 20,
    name: 'Cape Town Fire Station',
    type: 'Fire Station',
    address: '20 Buitenkant Street, Cape Town CBD, Western Cape',
    hours: '24/7',
    phone: '+27 21 480 7700',
    status: 'approved',
    lat: -33.925300,
    lng: 18.424100,
  },
  {
    id: 21,
    name: 'Pretoria Healthcare Social Centre',
    type: 'Health Centre',
    address: '240 Steve Biko Road, Arcadia, Pretoria, Gauteng',
    hours: '8:00 AM - 5:00 PM',
    phone: '+27 12 800 5000',
    status: 'approved',
    lat: -25.744600,
    lng: 28.188900,
  },
  {
    id: 22,
    name: 'Cape Town Food Bank',
    type: 'Food Bank',
    address: '56 Portswood Road, Paarden Eiland, Cape Town, Western Cape',
    hours: '9:00 AM - 5:00 PM',
    phone: '+27 21 511 4700',
    status: 'approved',
    lat: -33.907300,
    lng: 18.493200,
  },
  {
    id: 23,
    name: 'Johannesburg Public Library',
    type: 'Library',
    address: 'Cnr President & Rissik Street, Marshalltown, Johannesburg, Gauteng',
    hours: '8:00 AM - 5:00 PM',
    phone: '+27 11 334 0400',
    status: 'approved',
    lat: -26.204500,
    lng: 28.048000,
  },
  {
    id: 24,
    name: 'Eastern Cape Social Services Office',
    type: 'Social Development Office',
    address: '10 Bhisho Road, Bhisho, Eastern Cape',
    hours: '8:00 AM - 4:00 PM',
    phone: '+27 40 608 7040',
    status: 'approved',
    lat: -32.874600,
    lng: 27.470000,
  },
  {
    id: 25,
    name: 'Durban Central Library',
    type: 'Library',
    address: '33 Bram Fischer Road, Durban, KwaZulu-Natal',
    hours: '8:00 AM - 5:00 PM',
    phone: '+27 31 328 3000',
    status: 'approved',
    lat: -29.858600,
    lng: 31.021700,
  },
];

export const defaultSuggestions = [
  {
    id: 101,
    name: 'Community Health Center',
    type: 'Clinic',
    address: '789 Pine Street, Metropolis, NY 10001',
    hours: 'Mon-Fri: 8 AM - 6 PM',
    notes: 'Offers free checkups on Wednesdays',
    status: 'pending',
    submittedBy: 'john@example.com',
    submittedAt: '2024-01-15',
  },
  {
    id: 102,
    name: 'Eastside Library',
    type: 'Library',
    address: '456 Elm Street, Metropolis, NY 10001',
    hours: '9 AM - 8 PM',
    status: 'pending',
    submittedBy: 'sarah@example.com',
    submittedAt: '2024-01-14',
  },
];

const safeParse = (key, fallback) => {
  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    const stored = window.localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
};

const cleanServicesCache = () => {
  if (typeof window === 'undefined') return;
  const versionKey = 'service-finder:services-version';
  const currentVersion = window.localStorage.getItem(versionKey);
  if (Number(currentVersion) !== SERVICES_DATA_VERSION) {
    window.localStorage.removeItem(STORAGE_KEYS.services);
    window.localStorage.setItem(versionKey, String(SERVICES_DATA_VERSION));
  }
};

export const getStoredUser = () => safeParse(STORAGE_KEYS.user, null);
export const saveStoredUser = (user) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
  }
};
export const clearStoredUser = () => {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEYS.user);
  }
};

export const getStoredUsers = () => safeParse(STORAGE_KEYS.users, defaultUsers);
export const saveStoredUsers = (users) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  }
};

export const getStoredServices = () => {
  cleanServicesCache();
  return safeParse(STORAGE_KEYS.services, defaultServices);
};
export const saveStoredServices = (services) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEYS.services, JSON.stringify(services));
  }
};

export const getStoredSuggestions = () => safeParse(STORAGE_KEYS.suggestions, defaultSuggestions);
export const saveStoredSuggestions = (suggestions) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEYS.suggestions, JSON.stringify(suggestions));
  }
};

export const getStoredSavedServices = () => safeParse(STORAGE_KEYS.savedServices, []);
export const saveStoredSavedServices = (savedIds) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEYS.savedServices, JSON.stringify(savedIds));
  }
};

export const formatDate = (value) => {
  const date = value ? new Date(value) : new Date();
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
