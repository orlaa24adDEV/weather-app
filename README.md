# ClimaWeb

Una aplicación web del clima con mapa interactivo de España, construida con React, TypeScript, Tailwind CSS y Axios.

## Características

- **Búsqueda de ciudades** con autocompletado usando la API de Geocodificación de OpenWeatherMap
- **Clima actual** con temperatura, sensación térmica, humedad, viento, presión, visibilidad, amanecer y atardecer
- **Pronóstico de 5 días** agrupado por día
- **Lugares guardados** persistidos en localStorage con vista en cuadrícula
- **Mapa de España** con temperaturas en 16 ciudades, animaciones al pasar el ratón y leyenda de colores
- **Islas Canarias** incluidas en el mapa con detalle de 10m de resolución
- **Fondo de foto de ciudad** desde Unsplash con superposición semitransparente
- **Modo oscuro** conmutables
- **Idioma español/inglés** conmutables
- **Diseño responsive** con menú hamburguesa en móvil

## Tecnologías

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Axios
- OpenWeatherMap API (clima actual, pronóstico, geocodificación)
- Unsplash API (fotos de ciudades)
- D3-geo + world-atlas (generación de rutas SVG del mapa)

## Requisitos

- Node.js 18+
- Una clave API de [OpenWeatherMap](https://openweathermap.org/api)
- Una clave API de [Unsplash](https://unsplash.com/developers)

## Instalación

```bash
git clone <repo-url>
cd weather-app
npm install
```

Copia el archivo de variables de entorno:

```bash
cp .env.example .env
```

Edita `.env` y añade tus claves:

```
VITE_OWM_API_KEY=tu_clave_de_openweathermap
VITE_UNSPLASH_ACCESS_KEY=tu_clave_de_unsplash
```

## Ejecución

```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`.

## Construcción para producción

```bash
npm run build
npm run preview
```

## Estructura del proyecto

```
src/
├── components/       # Componentes React
│   ├── Header.tsx
│   ├── SearchBar.tsx
│   ├── WeatherCard.tsx
│   ├── ForecastCard.tsx
│   ├── WeatherDetails.tsx
│   ├── SavedPlaceCard.tsx
│   ├── SpainMap.tsx
│   └── LoadingSpinner.tsx
├── hooks/            # Hooks personalizados
│   ├── useWeather.ts
│   └── useLang.tsx
├── services/         # Llamadas API
│   └── weatherApi.ts
├── types/            # Tipos TypeScript
│   └── weather.ts
├── utils/            # Utilidades
│   ├── helpers.ts
│   ├── translations.ts
│   └── spainCities.ts
├── App.tsx
├── App.css
└── main.tsx
```

## Licencia

MIT
