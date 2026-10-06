/**
 * ==============================================================================
 * AIR QUALITY PREDICTION - CLIENT-SIDE INFERENCE & API CONNECTOR
 * ==============================================================================
 * This module provides:
 * 1. A client-side demonstration prediction engine (calculates standard sub-index
 *    and composite AQI according to CPCB / EPA environmental standards).
 * 2. A ready-to-use asynchronous connector function to call a real Python
 *    Flask / FastAPI backend serving a scikit-learn model (.pkl).
 * ==============================================================================
 */

import { aqiScale } from '../data/projectData';

/**
 * Standard Breakpoint Table for Sub-Index AQI calculation (CPCB / EPA Standards)
 */
const BREAKPOINTS = {
  pm25: [
    { cLow: 0, cHigh: 30, iLow: 0, iHigh: 50 },
    { cLow: 31, cHigh: 60, iLow: 51, iHigh: 100 },
    { cLow: 61, cHigh: 90, iLow: 101, iHigh: 200 },
    { cLow: 91, cHigh: 120, iLow: 201, iHigh: 300 },
    { cLow: 121, cHigh: 250, iLow: 301, iHigh: 400 },
    { cLow: 251, cHigh: 500, iLow: 401, iHigh: 500 },
  ],
  pm10: [
    { cLow: 0, cHigh: 50, iLow: 0, iHigh: 50 },
    { cLow: 51, cHigh: 100, iLow: 51, iHigh: 100 },
    { cLow: 101, cHigh: 250, iLow: 101, iHigh: 200 },
    { cLow: 251, cHigh: 350, iLow: 201, iHigh: 300 },
    { cLow: 351, cHigh: 430, iLow: 301, iHigh: 400 },
    { cLow: 431, cHigh: 600, iLow: 401, iHigh: 500 },
  ],
  no2: [
    { cLow: 0, cHigh: 40, iLow: 0, iHigh: 50 },
    { cLow: 41, cHigh: 80, iLow: 51, iHigh: 100 },
    { cLow: 81, cHigh: 180, iLow: 101, iHigh: 200 },
    { cLow: 181, cHigh: 280, iLow: 201, iHigh: 300 },
    { cLow: 281, cHigh: 400, iLow: 301, iHigh: 400 },
    { cLow: 401, cHigh: 600, iLow: 401, iHigh: 500 },
  ],
  so2: [
    { cLow: 0, cHigh: 40, iLow: 0, iHigh: 50 },
    { cLow: 41, cHigh: 80, iLow: 51, iHigh: 100 },
    { cLow: 81, cHigh: 380, iLow: 101, iHigh: 200 },
    { cLow: 381, cHigh: 800, iLow: 201, iHigh: 300 },
    { cLow: 801, cHigh: 1600, iLow: 301, iHigh: 400 },
    { cLow: 1601, cHigh: 2000, iLow: 401, iHigh: 500 },
  ],
  co: [
    { cLow: 0, cHigh: 1.0, iLow: 0, iHigh: 50 },
    { cLow: 1.1, cHigh: 2.0, iLow: 51, iHigh: 100 },
    { cLow: 2.1, cHigh: 10.0, iLow: 101, iHigh: 200 },
    { cLow: 10.1, cHigh: 17.0, iLow: 201, iHigh: 300 },
    { cLow: 17.1, cHigh: 34.0, iLow: 301, iHigh: 400 },
    { cLow: 34.1, cHigh: 50.0, iLow: 401, iHigh: 500 },
  ],
  o3: [
    { cLow: 0, cHigh: 50, iLow: 0, iHigh: 50 },
    { cLow: 51, cHigh: 100, iLow: 51, iHigh: 100 },
    { cLow: 101, cHigh: 168, iLow: 101, iHigh: 200 },
    { cLow: 169, cHigh: 208, iLow: 201, iHigh: 300 },
    { cLow: 209, cHigh: 748, iLow: 301, iHigh: 400 },
    { cLow: 749, cHigh: 1000, iLow: 401, iHigh: 500 },
  ]
};

/**
 * Calculates pollutant Sub-Index using the linear interpolation formula:
 * I = I_low + ((I_high - I_low) / (C_high - C_low)) * (C - C_low)
 */
function calculateSubIndex(conc, pollutantKey) {
  const table = BREAKPOINTS[pollutantKey];
  if (!table || conc == null || isNaN(conc) || conc < 0) return 0;
  
  for (const row of table) {
    if (conc >= row.cLow && conc <= row.cHigh) {
      return row.iLow + ((row.iHigh - row.iLow) / (row.cHigh - row.cLow)) * (conc - row.cLow);
    }
  }
  // If concentration exceeds highest bracket, extrapolate from last row
  const last = table[table.length - 1];
  return last.iHigh + ((conc - last.cHigh) / (last.cHigh - last.cLow)) * (last.iHigh - last.iLow);
}

/**
 * Maps numeric AQI to category metadata from the design system
 */
export function getCategoryInfo(aqi) {
  const rounded = Math.round(Math.max(0, aqi));
  for (const item of aqiScale) {
    if (rounded >= item.min && (rounded <= item.max || item.max === 500)) {
      return item;
    }
  }
  return aqiScale[aqiScale.length - 1];
}

/**
 * Client-Side Demonstration AQI Prediction Engine
 * Computes individual sub-indices and an empirical ML regression approximation.
 * 
 * @param {Object} inputs - { pm25, pm10, no2, so2, co, o3, temperature, humidity }
 * @returns {Object} Prediction result with AQI, category, sub-indices, and advisory
 */
export function predictLocalAQI(inputs) {
  const pm25 = parseFloat(inputs.pm25) || 0;
  const pm10 = parseFloat(inputs.pm10) || 0;
  const no2 = parseFloat(inputs.no2) || 0;
  const so2 = parseFloat(inputs.so2) || 0;
  const co = parseFloat(inputs.co) || 0;
  const o3 = parseFloat(inputs.o3) || 0;
  const temp = parseFloat(inputs.temperature) || 25;
  const humidity = parseFloat(inputs.humidity) || 50;

  // Calculate sub-indices for each pollutant
  const subIndices = {
    pm25: calculateSubIndex(pm25, 'pm25'),
    pm10: calculateSubIndex(pm10, 'pm10'),
    no2: calculateSubIndex(no2, 'no2'),
    so2: calculateSubIndex(so2, 'so2'),
    co: calculateSubIndex(co, 'co'),
    o3: calculateSubIndex(o3, 'o3'),
  };

  // Find dominant pollutant
  let maxSubIndex = 0;
  let dominantPollutant = 'PM2.5';
  
  const pollutantNames = {
    pm25: 'PM2.5',
    pm10: 'PM10',
    no2: 'NO₂',
    so2: 'SO₂',
    co: 'CO',
    o3: 'O₃'
  };

  for (const [key, value] of Object.entries(subIndices)) {
    if (value > maxSubIndex) {
      maxSubIndex = value;
      dominantPollutant = pollutantNames[key];
    }
  }

  // Composite regression estimation with meteorological interaction
  // (Simulates a Random Forest Regressor trained on atmospheric features)
  const weatherModifier = (humidity > 70 ? 1.05 : 1.0) * (temp > 35 ? 1.04 : 1.0);
  const weightedComposite = (
    subIndices.pm25 * 0.40 +
    subIndices.pm10 * 0.25 +
    subIndices.no2 * 0.15 +
    subIndices.o3 * 0.10 +
    subIndices.co * 0.05 +
    subIndices.so2 * 0.05
  );

  // In EPA / CPCB, overall AQI is max(subIndices), but continuous ML regressor models composite response
  const predictedAQI = Math.max(maxSubIndex * 0.9, weightedComposite) * weatherModifier;
  const roundedAQI = Math.round(predictedAQI * 10) / 10;
  const categoryInfo = getCategoryInfo(roundedAQI);

  return {
    aqi: roundedAQI,
    category: categoryInfo.category,
    color: categoryInfo.color,
    badgeClass: categoryInfo.badgeClass,
    description: categoryInfo.description,
    advisory: categoryInfo.advisory,
    dominantPollutant,
    subIndices: {
      'PM2.5': Math.round(subIndices.pm25),
      'PM10': Math.round(subIndices.pm10),
      'NO₂': Math.round(subIndices.no2),
      'SO₂': Math.round(subIndices.so2),
      'CO': Math.round(subIndices.co),
      'O₃': Math.round(subIndices.o3),
    },
    isLiveApi: false,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    notice: "Demo estimate computed using environmental sub-index regression. Connect your trained ML model/API for live backend predictions."
  };
}

/**
 * EXAMPLE: Real Backend ML Model Connector (Flask / FastAPI / Streamlit)
 * 
 * To connect your real Python model:
 * 1. Start your Flask / FastAPI server (e.g., python app.py running on http://localhost:5000)
 * 2. Pass the endpoint URL to this function.
 * 
 * @example
 * ```javascript
 * const result = await predictViaApi({
 *   pm25: 85, pm10: 120, no2: 35, so2: 12, co: 0.8, o3: 40
 * }, "http://localhost:5000/api/predict");
 * ```
 */
export async function predictViaApi(inputs, apiUrl = "http://localhost:5000/api/predict") {
  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(inputs),
    });

    if (!response.ok) {
      throw new Error(`Server returned status ${response.status}`);
    }

    const data = await response.json();
    // Expected response format from Flask: { aqi: 182.3, category: "Moderate", dominant: "PM2.5" }
    const categoryInfo = getCategoryInfo(data.aqi);

    return {
      aqi: data.aqi,
      category: data.category || categoryInfo.category,
      color: categoryInfo.color,
      badgeClass: categoryInfo.badgeClass,
      description: categoryInfo.description,
      advisory: categoryInfo.advisory,
      dominantPollutant: data.dominant || "PM2.5",
      isLiveApi: true,
      timestamp: new Date().toLocaleTimeString(),
      notice: "Live prediction returned from Python ML Model API."
    };
  } catch (err) {
    console.warn("Backend API not reachable, falling back to local model:", err);
    const fallback = predictLocalAQI(inputs);
    fallback.notice = `Backend API unavailable (${err.message}). Showing local estimate.`;
    return fallback;
  }
}
