/** Paleta semántica centralizada de Tendido */
export const Colors = {
  // Base
  background:  '#F5F3EE',   // crema claro
  surface:     '#FFFFFF',
  surfaceAlt:  '#F0EDE6',
  ink:         '#1F3A2E',   // verde oscuro principal
  inkSoft:     '#3D5C4A',
  secondary:   '#52675B',
  border:      '#D6D0C6',
  borderSoft:  '#E5E0D8',

  // Semántico
  need:        '#C0392B',   // rojo — Necesito ayuda
  needSoft:    '#FAEAEA',
  needBorder:  '#E8BFBF',

  offer:       '#1F3A2E',   // verde oscuro — Puedo ayudar
  offerSoft:   '#E6F0EA',
  offerBorder: '#B8D4C0',

  safe:        '#27AE60',   // verde brillante — Estoy bien
  safeSoft:    '#E8F8EE',
  safeBorder:  '#A8DDB8',

  // UI
  primary:     '#1F3A2E',
  tint:        '#E6F0EA',
  error:       '#C0392B',
  errorSoft:   '#FAEAEA',
  warning:     '#D97706',
  warningSoft: '#FEF3C7',
  success:     '#27AE60',
  successSoft: '#E8F8EE',

  // Texto sobre fondos de color
  onDark:      '#FFFFFF',
  onNeed:      '#FFFFFF',
  onOffer:     '#FFFFFF',
  onSafe:      '#FFFFFF',
} as const;

export type ColorKey = keyof typeof Colors;
