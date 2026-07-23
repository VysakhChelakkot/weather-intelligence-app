# Weather Intelligence

A high-performance, responsive Weather Intelligence web application built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. 

Powered directly by the free, public **Open-Meteo APIs** (Geocoding API & Forecast API) with **zero API keys required**.

---

## 🌟 Key Features

1. **City Search & Autocomplete**:
   - Real-time city search powered by the Open-Meteo Geocoding API.
   - Displays region, country code, and administrative boundaries.
   - Includes quick destination chips (London, New York, Tokyo, Paris, Sydney, Mumbai, Los Angeles).

2. **GPS Geolocation**:
   - Instant "Use My Location" functionality via HTML5 Geolocation API with automated reverse geocoding.

3. **Current Weather & Atmospheric Metrics**:
   - Current temperature, feels-like temperature, and daily high/low.
   - WMO Weather condition mapping with dynamic atmospheric color themes.
   - Wind speed, wind direction with compass rotation, and max wind gusts.
   - Humidity, dew point, UV index rating, pressure (hPa), visibility, and cloud cover %.
   - Sunrise & sunset schedule calculated in the target location's local timezone.

4. **Smart Planning Recommendations**:
   - **Umbrella & Rain Alert ☔**: Intelligent assessment of precipitation probability and rainfall accumulation.
   - **Outfit & Thermal Layering Guide 👕**: Contextual clothing recommendations (heavy coats, light jackets, breathable linen, sunglasses).
   - **Travel & Commute Safety 🚗**: Road condition alerts based on rain, fog, wind, and visibility.
   - **UV Protection Guidance ☀️**: Real-time sunscreen and exposure advice based on peak UV index.
   - **Outdoor Activity Radar 🏃**: Custom scoring system (0–100) for Running, Cycling, Hiking, Outdoor Dining, Photography, and Stargazing.

5. **24-Hour Interactive Hourly Trend Chart**:
   - Interactive line/area charts powered by `recharts`.
   - Switchable metrics: Temperature (°C/°F), Precipitation Chance (%), and Wind Speed.

6. **7-Day Forecast Cards**:
   - Visual temperature range bar graphs showing weekly relative heat spectrums.
   - Rain probability badges and expanded daily detail views.

7. **Unit System & Favorites Persistence**:
   - Seamless toggle between Metric (°C, km/h, mm) and Imperial (°F, mph, in).
   - Save favorite cities locally in `localStorage` for quick 1-click access.

8. **Graceful Error Handling**:
   - Clear feedback for invalid city names or network issues, with search suggestions and recovery buttons.

9. ## Deployment Instructions

   - ### AI Studio to GitHub
      1. Generate the app in Google AI Studio App Build.
      2. Use **Connect to GitHub** to create the repository.

   - ### GitHub to Cloudflare Pages
      1. Open Cloudflare → Workers & Pages.
      2. Create a new Pages project.
      3. Connect the GitHub repository.
      4. Use build command: `npm run build`
      5. Use output directory: `dist`
      6. Deploy the project.

   - ### Live URL
      Deployed successfully on Cloudflare Pages using the generated GitHub repository.

      [https://weather-intelligence-app.vysakhsajith-che.workers.dev/](https://weather-intelligence-app.vysakhsajith-che.workers.dev/)


---

## 🛠️ Technology Stack

- **Framework**: React 19 + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Charts**: Recharts
- **Data Source**: Open-Meteo Geocoding API (`https://geocoding-api.open-meteo.com`) & Forecast API (`https://api.open-meteo.com`)

---

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev

# Build for production
npm run build
```

---

## 📄 License

Apache-2.0 License. Open-Meteo data is offered under non-commercial Attribution 4.0 International (CC BY 4.0).
