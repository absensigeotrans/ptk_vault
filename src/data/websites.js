export const WEBSITE_CATEGORIES = [
  'Semua',
  'Absensi & GeoTrans',
  'Checklist Driver',
  'Checklist Ruangan'
];

export const INITIAL_WEBSITES = [
  {
    id: 'web-absensi-geotrans',
    title: 'Absensi GeoTrans Dashboard',
    category: 'Absensi & GeoTrans',
    description: 'Dashboard sistem informasi presensi dan pemantauan absensi terpadu pegawai GeoTrans.',
    url: 'https://geotrans-wm7v.vercel.app/',
    icon: 'map-pin',
    status: 'Online',
    badge: 'Dashboard',
    isPopular: true,
    tags: ['Absensi', 'GeoTrans', 'Presensi']
  },
  {
    id: 'web-checklist-drivers',
    title: 'Website Checklist Drivers',
    category: 'Checklist Driver',
    description: 'Portal checklist inspeksi kelayakan kendaraan armada harian dan kesiapan pengemudi (driver).',
    url: 'https://checklist-car-q8x3.vercel.app/',
    icon: 'car',
    status: 'Online',
    badge: 'Armada & Driver',
    isPopular: true,
    tags: ['Driver', 'Checklist Kendaraan', 'Inspeksi']
  },
  {
    id: 'web-checklist-ruangan',
    title: 'Website Checklist Ruangan',
    category: 'Checklist Ruangan',
    description: 'Sistem formulir checklist kebersihan, fasilitas sarana, dan pemeliharaan ruang kerja kantor.',
    url: 'https://checklist-ruangan.vercel.app/login',
    icon: 'building',
    status: 'Online',
    badge: 'Fasilitas',
    isPopular: true,
    tags: ['Ruangan', 'Fasilitas', 'Kebersihan']
  }
];

export const WEBSITES = INITIAL_WEBSITES;
