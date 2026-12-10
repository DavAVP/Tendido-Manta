export const categories = {
  water:     { label: 'Agua'       },
  food:      { label: 'Comida'     },
  medical:   { label: 'Medicina'   },
  rescue:    { label: 'Rescate'    },
  shelter:   { label: 'Refugio'    },
  transport: { label: 'Transporte' },
  energy:    { label: 'Energía'    },
  other:     { label: 'Otro'       },
} as const;

export const meetingPoints = {
  tarqui:       { name: 'Parque de Tarqui',         latitude: -0.9530,  longitude: -80.7140 },
  murcielago:   { name: 'Malecón El Murciélago',    latitude: -0.9400,  longitude: -80.7320 },
  sanMateo:     { name: 'Malecón de San Mateo',     latitude: -0.9530,  longitude: -80.8160 },
  barbasquillo: { name: 'Barbasquillo',             latitude: -0.9370,  longitude: -80.7510 },
  losEsteros:   { name: 'Los Esteros',              latitude: -0.9620,  longitude: -80.6900 },
  centro:       { name: 'Centro de Manta',          latitude: -0.9502,  longitude: -80.7108 },
} as const;
