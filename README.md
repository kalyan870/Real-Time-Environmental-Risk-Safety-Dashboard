# Environmental Risk & Safety Dashboard

<!-- live-demo:start -->
[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-Open_App-087F6D?style=for-the-badge)](https://instant-forecast.netlify.app/)

🌐 **Live App:** [https://instant-forecast.netlify.app/](https://instant-forecast.netlify.app/)

<!-- live-demo:end -->


[![GitHub repository](https://img.shields.io/static/v1?label=GitHub&message=kalyan870%2FReal-Time-Environmental-Risk-Safety-Dashboard&color=181717&style=flat-square&logo=github)](https://github.com/kalyan870/Real-Time-Environmental-Risk-Safety-Dashboard) [![Primary language](https://img.shields.io/badge/Primary%20language-HTML-2563eb?style=flat-square)](https://github.com/kalyan870/Real-Time-Environmental-Risk-Safety-Dashboard) [![Hosted preview](https://img.shields.io/badge/Hosted%20preview-Open-2ea44f?style=flat-square)](https://instant-forecast.netlify.app/)

<p align="center"><strong>A responsive weather and outdoor-risk dashboard for checking current conditions, forecast, air quality, UV index, and rain radar.</strong></p>
**Live link:** [https://instant-forecast.netlify.app/](https://instant-forecast.netlify.app/)

<p align="center">HTML · CSS · JavaScript · OpenWeather · Windy radar</p>

## Live preview

![Live screenshot of Environmental Risk & Safety Dashboard](docs/screenshots/live-preview.png)

[Open the live app →](https://instant-forecast.netlify.app/)

## Project overview

Search for a location or use browser geolocation to load weather conditions. The dashboard adds forecast cards, UV and air-quality indicators, saved favorite locations, theme switching, and a travel planner. Rain radar is embedded from Windy.

## Architecture

![Real-Time-Environmental-Risk-Safety-Dashboard architecture map](docs/images/real-time-environmental-risk-safety-dashboard-architecture.png)

[Architecture notes](docs/architecture.md) · [Editable SVG](docs/images/real-time-environmental-risk-safety-dashboard-architecture.svg)


```mermaid
flowchart LR
  U[Browser] --> UI[Weather dashboard]
  UI -->|same-origin request| P[api/weather.js]
  P -->|server-held API key| O[OpenWeather API]
  O --> P --> UI
  UI --> W[Windy embedded radar]
  UI --> L[localStorage: favorites]
```

The OpenWeather key is read by the serverless function from `OPENWEATHER_API_KEY`; it is no longer embedded in browser JavaScript.

## Deploy on Vercel or Netlify

1. Import this repository into Vercel or Netlify.
2. Add `OPENWEATHER_API_KEY` in the project's private environment-variable settings. The UV index uses OpenWeather One Call API 3.0, so the key must have that product enabled.
3. Deploy the project and open the generated URL. Vercel uses `api/weather.js`; Netlify uses `netlify/functions/weather.js` and the rewrite in `netlify.toml`. Both route through the same validated proxy for current weather, forecast, UV, and air-pollution requests.

**Live deployment note (checked 8 Dec 2026):** The linked Netlify page loaded, but `/api/weather` returned 404 because the Netlify function adapter was missing. This repository now includes the adapter and rewrite. The deployment must be rebuilt from this commit; live weather also requires the private `OPENWEATHER_API_KEY` setting.

Do not add the key to `index.html`, `script.js`, a `NEXT_PUBLIC_` variable, or Git. The previous key was present in repository history; rotate it with OpenWeather before relying on the new deployment.

## Run locally

Install the Vercel CLI and run `vercel dev` from this repository. Put `OPENWEATHER_API_KEY=your_key` in an ignored `.env.local` file at the project root. The static page uses the local `/api/weather` function, so opening `index.html` directly will not provide live API data.

## Features

- City search and browser location lookup
- Current temperature, feels-like temperature, humidity, wind, and visibility
- Forecast cards and a rain radar embed
- UV and air-quality readings when the provider returns data
- Favorite locations saved in this browser
- Theme toggle and a date/time-based outdoor planning panel

Weather feeds can be delayed or unavailable. The dashboard is an informational prototype, not an emergency warning system or a substitute for official local advisories.

The serverless weather proxy accepts only the documented actions, validates coordinates, keeps the provider key server-side, and times out an upstream request after 10 seconds. UV data comes from One Call API 3.0; the retired legacy UV endpoint is not used. Run `npm test` for the proxy and Netlify adapter checks; no frontend build step is needed for this static dashboard.

## Project structure

- `index.html` — dashboard markup
- `style.css` — responsive theme and layout
- `script.js` — browser interactions and same-origin API requests
- `api/weather.js` — server-side OpenWeather proxy
- `vercel.json` — response security headers
