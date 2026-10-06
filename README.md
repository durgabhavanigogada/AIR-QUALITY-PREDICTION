# Air Quality Prediction Using Machine Learning
> **A Machine Learning-Based Environmental Data Analysis and Prediction System**

A modern, responsive, production-quality React web application designed for college project presentations, research showcases, and viva demonstrations.

---

## 🚀 Quick Start & Setup

### 1. Prerequisites
Ensure you have **Node.js (v18+)** and **npm** installed on your system.

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000` (or the URL shown in the terminal).

### 4. Build for Production
```bash
npm run build
```
The optimized production bundle will be generated in the `dist/` directory, ready to deploy to **Vercel**, **Netlify**, or **GitHub Pages**.

---

## 📁 Project Structure

```text
├── index.html                    # HTML shell with Google Fonts & meta tags
├── vite.config.js                # Vite build configuration
├── tailwind.config.js            # Tailwind styling, theme tokens & custom colors
├── postcss.config.js             # PostCSS plugins configuration
├── package.json                  # Dependencies (React, Recharts, Framer Motion, Lucide)
├── src/
│   ├── main.jsx                  # Application entry point
│   ├── App.jsx                   # Main layout container & smooth scroll manager
│   ├── index.css                 # Glassmorphism utilities & global animations
│   ├── data/
│   │   └── projectData.js        # 🌟 ALL project texts, metrics, placeholders & sample data
│   ├── utils/
│   │   └── predict.js            # Client-side sub-index engine & Python API connector
│   └── components/
│       ├── Navbar.jsx            # Glassmorphism sticky navbar with active scrollspy
│       ├── Hero.jsx              # Hero headline, SVG city atmosphere, pollutant chips
│       ├── ProblemSection.jsx    # 4 core problem cards & highlighted project goal
│       ├── HowItWorks.jsx        # 6-step interactive ML pipeline stepper
│       ├── PredictForm.jsx       # Real-time multi-pollutant prediction form & gauge
│       ├── Dashboard.jsx         # Analytical Recharts (trends, forecast, donut, radar)
│       ├── Algorithms.jsx        # Model cards (Random Forest, Linear Reg, DT, SVR)
│       ├── DatasetSection.jsx    # UCI repository info, feature table, data cleaning
│       ├── Evaluation.jsx        # Error metrics (MAE, RMSE, R²) & comparison benchmarks
│       ├── Deployment.jsx        # Architecture blueprint, hosting & future scope
│       ├── Footer.jsx            # Team members, guide info, and quick links
│       └── ui/
│           ├── GlassCard.jsx     # Reusable glassmorphic animated card
│           ├── SectionHeading.jsx# Section eyebrow, title, and subtitle
│           ├── AqiGauge.jsx      # Semi-circular animated SVG AQI gauge
│           └── AqiScaleModal.jsx # National AQI standard modal breakdown
└── README.md
```

---

## ⚙️ How to Edit Content & Model Metrics

All editable content, team member details, supervisor info, dataset parameters, and model metrics are stored in a single centralized file:
👉 `src/data/projectData.js`

### 1. Updating Team Members & Supervisor
Open `src/data/projectData.js` and locate `projectMeta`:
```javascript
export const projectMeta = {
  academicYear: "2025 – 2026",
  guide: {
    name: "Dr. Prof. Name",
    designation: "Associate Professor",
    department: "Computer Science & Engineering"
  },
  teamMembers: [
    { name: "Your Name", rollNo: "22CSE01", role: "Model Training" },
    ...
  ]
};
```

### 2. Updating Model Evaluation Results
After running your Python training script, replace the placeholder numbers in `evaluationData`:
```javascript
export const evaluationData = {
  comparisonTable: [
    {
      model: "Random Forest Regressor",
      mae: "12.45",     // <-- Replace with your real MAE
      rmse: "17.84",    // <-- Replace with your real RMSE
      r2: "0.912",      // <-- Replace with your real R²
      status: "Best Performing",
      isBest: true
    },
    ...
  ]
};
```

---

## 🔌 Connecting a Real Python ML Backend (Flask / FastAPI)

If you have trained a machine learning model (`air_quality_model.pkl`), you can connect it directly to the frontend.

### 1. Minimal Flask API (`app.py`)
```python
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib, numpy as np

app = Flask(__name__)
CORS(app)  # Enable cross-origin requests

# Load serialized scikit-learn model
model = joblib.load('air_quality_model.pkl')

@app.route('/api/predict', methods=['POST'])
def predict():
    data = request.get_json()
    features = [
        float(data.get('pm25', 0)),
        float(data.get('pm10', 0)),
        float(data.get('no2', 0)),
        float(data.get('so2', 0)),
        float(data.get('co', 0)),
        float(data.get('o3', 0))
    ]
    aqi_pred = float(model.predict([features])[0])
    return jsonify({
        'aqi': round(aqi_pred, 2),
        'status': 'success'
    })

if __name__ == '__main__':
    app.run(port=5000, debug=True)
```

### 2. Connect in Frontend (`src/components/PredictForm.jsx`)
In `src/utils/predict.js`, call `predictViaApi(inputs, "http://localhost:5000/api/predict")`.

---

## 📋 Source Material & Placeholders Audit

### Content Derived Directly from User Project Materials:
- **Title & Subtitle**: "Air Quality Prediction Using Machine Learning — A Machine Learning-Based Environmental Data Analysis and Prediction System"
- **Problem Statement**: Air Quality Threats, Detection Challenge, Traditional Limitations, and Need for Automation.
- **Project Goal**: "Predict the continuous AQI value or air-quality category for new environmental conditions using extracted pollutant features and a trained machine-learning model."
- **Pipeline Stages**: Data Collection → Preprocessing → Feature Selection → Model Training → Prediction → Evaluation.
- **Pollutants Analyzed**: PM2.5, PM10, NO₂, SO₂, CO, O₃, Ambient Temperature, Relative Humidity.
- **Algorithms Evaluated**: Linear Regression, Decision Tree Regressor, Random Forest Regressor, Support Vector Regression (SVR).
- **Dataset Reference**: UCI Machine Learning Repository (Air Quality Dataset ID 360 / PhiUSIIL ID 967) with missing values coded as `-200`.
- **Evaluation Criteria**: MAE, MSE, RMSE, R² Score.
- **Deployment Architecture**: React Frontend ⇄ Flask/FastAPI REST API ⇄ `air_quality_model.pkl` inference pipeline.

### Items Marked as Placeholders for User Customization:
- **Student Team Names & Roll Numbers**: Clearly labelled in `src/data/projectData.js`.
- **Project Guide / Supervisor Information**: Clearly labelled in `src/data/projectData.js`.
- **Final Exact Metric Values**: Highlighted with `(Placeholder)` and `Replace with your results`.
- **Dashboard Charts**: Explicitly marked with `"Sample data"` badges.
