export const C = {
  background: '#F2F4EE',
  surface: '#FFFFFF',
  surfaceAlt: '#F0EDE6',
  ink: '#1F3A2E',
  inkMid: '#2F5D46',
  inkSoft: '#3D5C4A',
  secondary: '#52675B',
  muted: '#8FA598',
  border: '#D6D0C6',
  borderSoft: '#E5E0D8',
  tint: '#E6F0EA',

  need: '#C0392B',
  needSoft: '#FAEAEA',
  needBorder: '#E8BFBF',

  offer: '#2B6CB0',
  offerSoft: '#EBF4FF',
  offerBorder: '#BFD7F5',

  safe: '#27AE60',
  safeSoft: '#E8F8EE',
  safeBorder: '#A8DDB8',

  error: '#C0392B',
  errorSoft: '#FAEAEA',
  warning: '#D97706',
  warningSoft: '#FEF3C7',
  success: '#27AE60',
  successSoft: '#E8F8EE',
  onDark: '#FFFFFF',
  onDarkSub: '#C4DECE',

  fontSm: 13,
  fontBase: 15,
  fontMd: 17,
  fontLg: 20,
  fontXl: 28,
  fontHero: 46,

  gap: 8,
  gapMd: 12,
  gapLg: 16,
  pad: 16,
  padSm: 10,

  radiusSm: 10,
  radiusMd: 14,
  radius: 20,
  radiusPill: 999,
  touchMin: 48,
} as const;

export const MANTA_CENTER = {
  latitude: -0.9502,
  longitude: -80.7108,
};

export const MAP_DELTA = {
  latitudeDelta: 0.09,
  longitudeDelta: 0.09,
};

export const TYPE_LABEL = {
  need: 'Necesito',
  offer: 'Ofrezco',
  safe: 'Estoy bien',
} as const;
