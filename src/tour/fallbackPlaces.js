export const fallbackPlaces = [
  {
    id: 'republic-square',
    name: 'Republic Square',
    description:
      'Yerevan\'s central civic square is the city\'s best-known public landmark, framed by grand government buildings and used for ceremonies, concerts, and holiday installations.',
    image: '/assets/panoramas/360_Panorama_-_New_Year_decorations_of_Republic_Square_in_Yerevan,_Armenia_2022.jpg',
    previewImage: '/assets/panoramas/old-town-arch.png',
    info: {
      location: 'Kentron, Yerevan',
      category: 'Civic Monument',
      duration: '15 to 20 minutes',
      bestTime: 'Evening or holiday season',
      highlights: ['Tuff-stone facades', 'Central fountain zone', 'Major city gathering point'],
    },
    view: { yaw: 0, pitch: -2, fov: 66 },
    hotspots: [
      { targetPlaceId: 'national-gallery', yaw: -26, pitch: -5, label: 'National Gallery' },
      { targetPlaceId: 'tsitsernakaberd', yaw: 38, pitch: -4, label: 'Tsitsernakaberd' },
      { targetPlaceId: 'mit-wpu-vyas-building', yaw: 98, pitch: -3, label: 'MIT-WPU Vyas Building' },
    ],
  },
  {
    id: 'national-gallery',
    name: 'National Gallery',
    description:
      'This frontage on Republic Square anchors one of Armenia\'s most important cultural institutions, linking the ceremonial center of Yerevan with the country\'s national art collection.',
    image: '/assets/panoramas/360_Panorama_-_New_Year_decorations_in_front_of_National_Gallery_Building_of_Armenia,_Yeravan_2022.jpg',
    previewImage: '/assets/panoramas/museum-terrace.png',
    info: {
      location: 'Republic Square, Yerevan',
      category: 'Cultural Landmark',
      duration: '10 to 15 minutes',
      bestTime: 'Late afternoon',
      highlights: ['National Gallery facade', 'Museum forecourt', 'Festive square frontage'],
    },
    view: { yaw: 10, pitch: -1, fov: 64 },
    hotspots: [
      { targetPlaceId: 'republic-square', yaw: 146, pitch: -3, label: 'Republic Square' },
      { targetPlaceId: 'tsitsernakaberd', yaw: -44, pitch: -2, label: 'Tsitsernakaberd' },
    ],
  },
  {
    id: 'tsitsernakaberd',
    name: 'Tsitsernakaberd',
    description:
      'The approach to the Armenian Genocide Memorial is one of Yerevan\'s most solemn monumental spaces, designed for remembrance, procession, and national reflection.',
    image: '/assets/panoramas/360_Panorama_of_alley_to_Armenian_Genocide_Memorial_at_Tsitsernakaberd,_Yerevan_2022.jpg',
    previewImage: '/assets/panoramas/market-square.png',
    info: {
      location: 'Tsitsernakaberd Park, Yerevan',
      category: 'Memorial Monument',
      duration: '20 to 30 minutes',
      bestTime: 'Morning or sunset',
      highlights: ['Memorial approach', 'Tree-lined axis', 'Historic remembrance site'],
    },
    view: { yaw: -6, pitch: -1, fov: 62 },
    hotspots: [
      { targetPlaceId: 'national-gallery', yaw: 126, pitch: -3, label: 'National Gallery' },
      { targetPlaceId: 'republic-square', yaw: -28, pitch: -2, label: 'Republic Square' },
    ],
  },
  {
    id: 'mit-wpu-vyas-building',
    name: 'MIT-WPU Vyas Building',
    description:
      'A street-level 360° view of the Vyas Building frontage, showing the curved facade, shaded pedestrian edge, and the immediate arrival context outside the academic block.',
    image: '/assets/panoramas/PANO_20260409_150916_0.jpg',
    previewImage: '/assets/panoramas/PANO_20260409_150916_0.jpg',
    info: {
      location: 'MIT-WPU Campus, Kothrud, Pune',
      category: 'Academic Building',
      duration: '5 to 10 minutes',
      bestTime: 'Morning or late afternoon',
      highlights: ['Curved facade', 'Tree-lined sidewalk', 'Main road approach'],
    },
    view: { yaw: -44, pitch: -5, fov: 68 },
    hotspots: [
      { targetPlaceId: 'mit-wpu-parking', yaw: 118, pitch: -5, label: 'Parking Area' },
      { targetPlaceId: 'republic-square', yaw: -118, pitch: -3, label: 'Republic Square' },
    ],
  },
  {
    id: 'mit-wpu-parking',
    name: 'MIT-WPU Parking Area',
    description:
      'A wide 360° view across the open parking ground looking back toward the Vyas Building, useful for visitor orientation, drop-off understanding, and general campus approach planning.',
    image: '/assets/panoramas/PANO_20260409_151342_2.jpg',
    previewImage: '/assets/panoramas/PANO_20260409_151342_2.jpg',
    info: {
      location: 'MIT-WPU Campus, Kothrud, Pune',
      category: 'Parking & Arrival Zone',
      duration: '3 to 5 minutes',
      bestTime: 'Daytime',
      highlights: ['Open parking ground', 'Vyas Building overview', 'Arrival and access context'],
    },
    view: { yaw: 8, pitch: -6, fov: 70 },
    hotspots: [{ targetPlaceId: 'mit-wpu-vyas-building', yaw: -92, pitch: -4, label: 'Vyas Building' }],
  },
];
