export interface SpainCity {
  name: string
  id: number
  coords: [number, number]
}

export const spainCities: SpainCity[] = [
  { name: 'Madrid', id: 3117735, coords: [40.4168, -3.7038] },
  { name: 'Barcelona', id: 3128760, coords: [41.3874, 2.1686] },
  { name: 'Valencia', id: 3104478, coords: [39.4699, -0.3763] },
  { name: 'Seville', id: 2510911, coords: [37.3891, -5.9845] },
  { name: 'Zaragoza', id: 3104324, coords: [41.6488, -0.8891] },
  { name: 'Málaga', id: 2514256, coords: [36.7213, -4.4214] },
  { name: 'Murcia', id: 2513417, coords: [37.9922, -1.1307] },
  { name: 'Palma', id: 2512987, coords: [39.5696, 2.6502] },
  { name: 'Bilbao', id: 3128026, coords: [43.2630, -2.9350] },
  { name: 'Alicante', id: 2521978, coords: [38.3452, -0.4810] },
  { name: 'Granada', id: 2517117, coords: [37.1773, -3.5986] },
  { name: 'Valladolid', id: 3106672, coords: [41.6523, -4.7245] },
  { name: 'Vigo', id: 3105223, coords: [42.2406, -8.7207] },
  { name: 'Gijón', id: 3117232, coords: [43.5322, -5.6611] },
]
