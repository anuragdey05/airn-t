<div align="center">

# airn't

**How many cigarettes is the air you breathe?**

airn't turns live air quality anywhere on Earth into a number people actually feel: cigarettes smoked per day.

[**Live demo →**](https://airn-t.vercel.app)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

<img src="docs/screenshots/airnt-03-result.png" alt="New Delhi result: about 2.1 cigarette equivalents per day" width="820"/>

</div>

---

## Why I built it

An AQI of 152 means little to most people. "Your air today is about two cigarettes" lands immediately. The idea came from a conversation with an economics-major friend about how much smoking bad air really amounts to, and the app is built on the published research behind that comparison.

## What it does

- **Your air, as cigarettes.** Use your location or pick any city, and airn't fetches live PM2.5 and converts it into cigarette equivalents per day.
- **Adjust your exposure.** Hours outside, activity level (sitting to outdoor cardio) and whether you run an air purifier all change the estimate.
- **Explore.** Compare two cities side by side, see a global ranking of polluted cities, look at recent trends and the forecast, and put a pack-price on a week, month or year of exposure.
- **The science.** Every number links back to the papers it comes from.
- **Share your edition.** Each city gets a shareable "edition" card, with a server-rendered preview image for social links.

| Landing | City edition | Explore |
|---|---|---|
| <img src="docs/screenshots/airnt-01-home.png" width="260"/> | <img src="docs/screenshots/airnt-02-city-pack.png" width="260"/> | <img src="docs/screenshots/airnt-04-explore.png" width="260"/> |

<!-- Demo GIF: record a 10-15 second clip (pick a city → pack opens → Explore) and save it as docs/demo.gif -->
<!-- ![airn't demo](docs/demo.gif) -->

## How it works

1. **Location.** Browser geolocation or a city search (Open-Meteo Geocoding), with reverse geocoding from BigDataCloud.
2. **Air quality.** Live PM2.5 and US AQI from Open-Meteo's CAMS global model. If you add a WAQI token, airn't also checks the nearest physical ground station.
3. **Conversion.** Berkeley Earth's rule of thumb (Muller & Muller, 2015): about 22 µg/m³ of PM2.5 breathed for 24 hours is roughly one cigarette. airn't scales that by your hours outside, breathing rate for your activity, and indoor filtration.
4. **Economics layer.** A dose-response curve (Pope et al., 2009), prospect theory (Kahneman & Tversky, 1979) and rational addiction (Becker & Murphy, 1988) drive the "one more cigarette" model in Explore.
5. **Sharing.** A Vercel Edge Function (`api/og.ts`) draws a social preview image for each city on the fly.

## Tech

- React + TypeScript, built with Vite
- Tailwind CSS v4 and GSAP for the pack and globe animations
- Vercel hosting, with an Edge Function for share images
- Vitest + Testing Library for tests

## Run it locally

```bash
git clone https://github.com/anuragdey05/airn-t.git
cd airn-t
npm install
npm run dev      # http://localhost:5173
npm test         # run the test suite
```

No API keys are needed. Open-Meteo is free and keyless; a WAQI token is optional.

## Project structure

```text
src/
  components/   UI: globe, cigarette pack, city edition, explore views
  lib/          aqiService (data fetching), economics (models), shareCard
  hooks/        city search, motion helpers
api/og.ts       edge function for share images
tests/          Vitest tests
```

## Caveats

These are estimates for awareness, not medical advice. The cigarette comparison is about fine-particle exposure only, not every harm from smoking.
