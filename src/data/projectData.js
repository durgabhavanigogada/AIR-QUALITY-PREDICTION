/**
 * ==============================================================================
 * AIR QUALITY PREDICTION - PROJECT DATA CONFIGURATION
 * ==============================================================================
 * Central data file containing all text content, project information,
 * algorithm details, dataset specifications, chart data, and evaluation placeholders.
 * 
 * NOTE FOR COLLEGE PROJECT PRESENTATION:
 * Edit the values in this file to update any metric, team detail, or dataset
 * configuration without touching the UI components.
 * ==============================================================================
 */

export const projectMeta = {
  title: "Air Quality Prediction Using Machine Learning",
  subtitle: "A Machine Learning-Based Environmental Data Analysis and Prediction System",
  shortTitle: "Air Quality ML",
  domain: "Machine Learning • Environmental Data Analysis • Predictive Analytics",
  badges: [
    "Machine Learning",
    "Environmental Data",
    "Predictive Regression",
    "Time-Series Analysis"
  ],
  academicYear: "2025 – 2026",
  course: "Machine Learning Laboratory / Final Year Project",
  department: "Department of Computer Science & Engineering",
  institution: "College Project Portal",
  guide: {
    name: "[Add Guide / Supervisor Name Here]",
    designation: "Assistant Professor / Project Coordinator",
    department: "Computer Science & Engineering"
  },
  teamMembers: [
    { name: "[Student Name 1]", rollNo: "[Roll Number 1]", role: "ML Model Development & Training" },
    { name: "[Student Name 2]", rollNo: "[Roll Number 2]", role: "Data Preprocessing & Feature Engineering" },
    { name: "[Student Name 3]", rollNo: "[Roll Number 3]", role: "Frontend UI & Web Application Integration" },
    { name: "[Student Name 4]", rollNo: "[Roll Number 4]", role: "Testing, Evaluation & Deployment" },
  ]
};

export const heroData = {
  headline: "Air Quality Prediction Using Machine Learning",
  subheadline: "Predict air quality from environmental measurements using machine learning.",
  description: "Pollutants such as PM2.5, PM10, NO₂, SO₂, CO and O₃ can affect human health and the environment, and this project uses machine learning to analyse these measurements and predict air quality.",
  primaryCta: "Predict Air Quality",
  secondaryCta: "Explore Project",
  pollutantsOverview: [
    {
      code: "PM2.5",
      name: "Fine Particulate Matter",
      unit: "µg/m³",
      safeLimit: "0 - 30 µg/m³ (India / WHO Standard)",
      description: "Inhalable particles with diameters ≤ 2.5 µm that penetrate deep into the lungs and enter the bloodstream.",
      icon: "Dust"
    },
    {
      code: "PM10",
      name: "Coarse Particulate Matter",
      unit: "µg/m³",
      safeLimit: "0 - 50 µg/m³",
      description: "Inhalable particles with diameters ≤ 10 µm originating from dust, construction, and vehicle wear.",
      icon: "Wind"
    },
    {
      code: "NO₂",
      name: "Nitrogen Dioxide",
      unit: "µg/m³",
      safeLimit: "0 - 40 µg/m³",
      description: "Emitted from vehicle exhaust and power stations; contributes to smog, acid rain, and respiratory inflammation.",
      icon: "Flame"
    },
    {
      code: "SO₂",
      name: "Sulfur Dioxide",
      unit: "µg/m³",
      safeLimit: "0 - 40 µg/m³",
      description: "Produced by burning fossil fuels in industrial facilities; causes severe throat and eye irritation.",
      icon: "Factory"
    },
    {
      code: "CO",
      name: "Carbon Monoxide",
      unit: "mg/m³",
      safeLimit: "0 - 2 mg/m³",
      description: "Colorless, odorless toxic gas from incomplete fuel combustion that impairs oxygen delivery in the blood.",
      icon: "CloudFog"
    },
    {
      code: "O₃",
      name: "Ground-Level Ozone",
      unit: "µg/m³",
      safeLimit: "0 - 50 µg/m³",
      description: "Secondary pollutant formed by sunlight reacting with NOx and VOCs; triggers asthma and reduces lung capacity.",
      icon: "Sun"
    }
  ]
};

export const problemStatementData = {
  eyebrow: "THE ENVIRONMENTAL CHALLENGE",
  title: "Why Air Quality Prediction Matters",
  subtitle: "Understanding the urgency and technical limitations of conventional environmental monitoring.",
  cards: [
    {
      id: 1,
      title: "Air Quality Threats",
      icon: "AlertTriangle",
      description: "Elevated atmospheric pollutants such as PM2.5, PM10, NO₂, SO₂, CO, and O₃ pose severe public health risks, respiratory diseases, and widespread environmental degradation."
    },
    {
      id: 2,
      title: "Detection Challenge",
      icon: "Activity",
      description: "Air quality data exhibits high non-linearity, complex multi-pollutant correlations, and continuous temporal variations influenced by local weather and atmospheric shifts."
    },
    {
      id: 3,
      title: "Traditional Limitations",
      icon: "Clock",
      description: "Manual monitoring stations and static threshold rules mainly report historical data, suffer from sensor delay, and fail to capture multi-variable dynamic trends consistently."
    },
    {
      id: 4,
      title: "Need for Automation",
      icon: "Cpu",
      description: "A data-driven machine learning regression model can learn intricate patterns from historical sensor data and produce rapid, automated, repeatable AQI predictions."
    }
  ],
  goal: {
    bannerTitle: "Project Goal",
    text: "Predict the continuous AQI value or air-quality category for new environmental conditions using extracted pollutant features and a trained machine-learning model."
  }
};

export const howItWorksData = {
  eyebrow: "SYSTEM PIPELINE & ARCHITECTURE",
  title: "How the Prediction System Works",
  subtitle: "An end-to-end data pipeline transforming raw atmospheric observations into actionable air quality forecasts.",
  steps: [
    {
      number: "01",
      title: "Data Collection",
      shortDesc: "Gather historical pollutant and weather measurements from sensors and public repositories.",
      details: "Collects multi-parameter records including PM2.5, PM10, NO₂, SO₂, CO, O₃, ambient temperature, and relative humidity.",
      icon: "Database"
    },
    {
      number: "02",
      title: "Preprocessing",
      shortDesc: "Clean data, impute missing sensor values (-200 flags), and filter outliers.",
      details: "Applies median/mean imputation, time-series alignment, and handles sensor drift or missing timestamps.",
      icon: "Filter"
    },
    {
      number: "03",
      title: "Feature Selection",
      shortDesc: "Extract core chemical indices and scale numerical values uniformly.",
      details: "Performs feature correlation analysis, dimensionality reduction, and standardizes variables via MinMaxScaler/StandardScaler.",
      icon: "Sliders"
    },
    {
      number: "04",
      title: "Model Training",
      shortDesc: "Train regression algorithms on split training data (80/20 split).",
      details: "Fits candidate algorithms (Linear Regression, Decision Tree, Random Forest, SVR) to capture linear and non-linear patterns.",
      icon: "Brain"
    },
    {
      number: "05",
      title: "Prediction",
      shortDesc: "Pass new environmental inputs through trained pipeline for real-time AQI inference.",
      details: "Estimates numerical AQI value and classifies it into standardized environmental health categories.",
      icon: "Gauge"
    },
    {
      number: "06",
      title: "Evaluation",
      shortDesc: "Validate accuracy against ground truth using MAE, MSE, RMSE, and R² scores.",
      details: "Evaluates residual distribution, error margins, and selects the optimal regression model for deployment.",
      icon: "CheckCircle2"
    }
  ]
};

export const aqiScale = [
  {
    range: "0 – 50",
    min: 0,
    max: 50,
    category: "Good",
    color: "#22C55E",
    bgLight: "bg-emerald-50",
    borderLight: "border-emerald-200",
    textLight: "text-emerald-700",
    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
    description: "Air quality is satisfactory and poses little or no risk to public health.",
    advisory: "Ideal conditions for outdoor exercise, walking, and natural ventilation."
  },
  {
    range: "51 – 100",
    min: 51,
    max: 100,
    category: "Satisfactory / Moderate",
    color: "#84CC16",
    bgLight: "bg-lime-50",
    borderLight: "border-lime-200",
    textLight: "text-lime-700",
    badgeClass: "bg-lime-100 text-lime-800 border-lime-300",
    description: "Air quality is acceptable. Very sensitive individuals may experience minor irritation.",
    advisory: "Sensitive individuals should consider reducing prolonged outdoor heavy exertion."
  },
  {
    range: "101 – 200",
    min: 101,
    max: 200,
    category: "Moderate / Sensitive",
    color: "#EAB308",
    bgLight: "bg-amber-50",
    borderLight: "border-amber-200",
    textLight: "text-amber-700",
    badgeClass: "bg-amber-100 text-amber-800 border-amber-300",
    description: "Breathing discomfort possible for people with lung disease, asthma, and children.",
    advisory: "Wear masks if sensitive; limit intense outdoor sports during peak traffic hours."
  },
  {
    range: "201 – 300",
    min: 201,
    max: 300,
    category: "Poor / Unhealthy",
    color: "#F97316",
    bgLight: "bg-orange-50",
    borderLight: "border-orange-200",
    textLight: "text-orange-700",
    badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
    description: "Health alert: General public may experience adverse symptoms; sensitive groups severely affected.",
    advisory: "Avoid prolonged outdoor activities; use air purifiers and close windows."
  },
  {
    range: "301 – 400",
    min: 301,
    max: 400,
    category: "Very Poor",
    color: "#EF4444",
    bgLight: "bg-red-50",
    borderLight: "border-red-200",
    textLight: "text-red-700",
    badgeClass: "bg-red-100 text-red-800 border-red-300",
    description: "Respiratory illness warning: May cause significant distress even in healthy individuals.",
    advisory: "Stay indoors, run HEPA filtration, wear N95 respirators if traveling outside."
  },
  {
    range: "401 – 500+",
    min: 401,
    max: 500,
    category: "Severe / Hazardous",
    color: "#7F1D1D",
    bgLight: "bg-rose-50",
    borderLight: "border-rose-200",
    textLight: "text-rose-900",
    badgeClass: "bg-rose-100 text-rose-900 border-rose-300",
    description: "Emergency health warning: Entire population is likely to be affected by acute respiratory distress.",
    advisory: "Remain strictly indoors. All physical outdoor exertion must be avoided."
  }
];

export const samplePresetValues = [
  {
    name: "Clean Mountain Air (Good)",
    location: "Shimla Hill Station",
    pm25: 18.2,
    pm10: 28.5,
    no2: 12.4,
    so2: 5.1,
    co: 0.35,
    o3: 24.0,
    temperature: 18.5,
    humidity: 55
  },
  {
    name: "Urban Residential (Moderate)",
    location: "Greenwood Suburb",
    pm25: 68.5,
    pm10: 105.0,
    no2: 38.2,
    so2: 18.6,
    co: 0.95,
    o3: 42.1,
    temperature: 26.0,
    humidity: 62
  },
  {
    name: "Industrial Corridor (Poor)",
    location: "North Industrial Zone",
    pm25: 142.48,
    pm10: 181.21,
    no2: 53.13,
    so2: 59.75,
    co: 5.92,
    o3: 125.04,
    temperature: 31.4,
    humidity: 48
  },
  {
    name: "Heavy Smog Event (Very Poor)",
    location: "Metropolitan Ring Road",
    pm25: 248.5,
    pm10: 312.0,
    no2: 146.2,
    so2: 73.5,
    co: 7.85,
    o3: 168.3,
    temperature: 22.1,
    humidity: 78
  }
];

export const algorithmsData = [
  {
    id: "random-forest",
    name: "Random Forest Regressor",
    category: "Ensemble Learning",
    badge: "Primary / Featured Model",
    description: "An ensemble learning method that constructs a multitude of decision trees at training time and outputs the mean prediction of individual trees.",
    howItWorks: "Random Forest builds multiple bagging decision trees with randomized feature sub-sampling, aggregating results across all estimators to smooth decision boundaries and drastically lower variance.",
    hyperparameters: [
      { name: "n_estimators", value: "250 (Configurable)", desc: "Number of boosting/bagging trees" },
      { name: "max_depth", value: "12 (Configurable)", desc: "Maximum allowable tree depth" },
      { name: "random_state", value: "42", desc: "Seed for reproducibility" }
    ],
    strengths: [
      "High predictive accuracy for non-linear multi-pollutant interactions",
      "Robust against overfitting compared to individual decision trees",
      "Provides intuitive feature importance scores for pollutant ranking",
      "Handles missing data and noisy sensor fluctuations gracefully"
    ],
    limitations: [
      "Higher computational and memory footprint during inference",
      "Cannot extrapolate beyond the range of training data targets",
      "Less interpretable than a simple linear equation"
    ],
    pros: ["Exceptional accuracy", "Resistant to overfitting", "Captures non-linear dependencies"],
    cons: ["Slower training", "Larger file size (.pkl)"]
  },
  {
    id: "linear-regression",
    name: "Linear Regression",
    category: "Parametric Regression",
    badge: "Baseline Model",
    description: "A standard statistical model assuming a linear relationship between input pollutant features and the continuous air quality response variable.",
    howItWorks: "Calculates optimal coefficients by minimizing the Sum of Squared Residuals (Ordinary Least Squares) between observed sensor readings and predicted AQI values.",
    hyperparameters: [
      { name: "fit_intercept", value: "True", desc: "Calculates the intercept term" },
      { name: "copy_X", value: "True", desc: "Avoids overwriting feature matrix in memory" }
    ],
    strengths: [
      "Extremely fast training and low computational latency",
      "Direct mathematical interpretability with explicit feature weights",
      "Serves as an essential baseline benchmark for evaluating complex ML models"
    ],
    limitations: [
      "Fails to capture non-linear pollutant chemical interactions",
      "Highly vulnerable to multi-collinearity and extreme outlier spikes",
      "Assumes homoscedasticity and normally distributed errors"
    ],
    pros: ["Fastest execution", "Transparent coefficients", "Zero hyperparameter tuning required"],
    cons: ["Poor fit for non-linear atmospheric physics", "High bias on complex data"]
  },
  {
    id: "decision-tree",
    name: "Decision Tree Regressor",
    category: "Non-Parametric Tree",
    badge: "Interpretable Tree",
    description: "A tree-structured regressor that recursively partitions the multi-dimensional feature space into discrete homogeneous regions.",
    howItWorks: "Splits sensor data hierarchically based on threshold criteria (e.g. MSE reduction / variance reduction) until stopping criteria like max_depth are satisfied.",
    hyperparameters: [
      { name: "criterion", value: "squared_error", desc: "Variance reduction metric" },
      { name: "max_depth", value: "8", desc: "Prevents runaway tree expansion" },
      { name: "min_samples_split", value: "10", desc: "Minimum samples needed to split" }
    ],
    strengths: [
      "Simple to visualize and explain to non-technical stakeholders",
      "Implicitly performs non-linear feature interaction modeling",
      "Requires minimal data normalization or scale transformations"
    ],
    limitations: [
      "Prone to high variance and severe overfitting if unpruned",
      "Sensitive to small variations in the training sample",
      "Creates piecewise constant approximations rather than smooth curves"
    ],
    pros: ["Visualizable tree rules", "Handles mixed feature types", "Fast training"],
    cons: ["Prone to overfitting", "Unstable with slight data shifts"]
  },
  {
    id: "svr",
    name: "Support Vector Regression (SVR)",
    category: "Kernel Method",
    badge: "Margin-Based Regressor",
    description: "A margin-based regression algorithm that fits an optimal hyperplane within an ε-insensitive tube in high-dimensional feature space.",
    howItWorks: "Employs kernel transformations (such as Radial Basis Function / RBF) to map input pollutant records into higher dimensions where non-linear patterns become linearly separable.",
    hyperparameters: [
      { name: "kernel", value: "rbf", desc: "Radial Basis Function kernel" },
      { name: "C", value: "1.0", desc: "Regularization penalty parameter" },
      { name: "epsilon (ε)", value: "0.1", desc: "Epsilon-tube margin threshold" }
    ],
    strengths: [
      "Effective in high-dimensional feature representations",
      "Memory efficient as it only relies on support vectors",
      "Robust to outliers outside the margin tube via regularization parameter C"
    ],
    limitations: [
      "Sensitive to feature scaling (requires StandardScaler)",
      "Computationally expensive to train on massive datasets (O(n²) to O(n³))",
      "Requires careful tuning of C, gamma, and epsilon hyperparameters"
    ],
    pros: ["Strong mathematical foundation", "Effective for small-to-medium datasets", "Robust margin"],
    cons: ["Requires feature scaling", "Tuning complexity"]
  }
];

export const datasetData = {
  eyebrow: "DATASET SPECIFICATIONS & PREPROCESSING",
  title: "Air Quality Data Architecture",
  subtitle: "Sourced from benchmark environmental repositories and preprocessed for machine learning regression pipelines.",
  sources: [
    {
      name: "UCI Machine Learning Repository: Air Quality Dataset",
      id: "Dataset ID: 360",
      description: "Contains 9,358 instances of hourly averaged measurements from 5 metal oxide chemical sensors in an Italian urban city co-located with a certified reference analyzer.",
      url: "https://archive.ics.uci.edu/dataset/360/air+quality"
    },
    {
      name: "Open Environmental Monitoring / AirGuard Repository",
      id: "Dataset ID: 967 / Custom Benchmark",
      description: "Multivariate dataset containing ground-level concentrations of PM2.5, PM10, NO₂, SO₂, CO, O₃ alongside ambient meteorological factors.",
      url: "https://archive.ics.uci.edu"
    }
  ],
  datasetStats: {
    totalInstances: "9,358 (UCI) / 700+ (Educational Benchmark)",
    totalAttributes: "15 Raw Features / 6 Core Pollutant Predictors",
    missingValueCode: "-200 (UCI) handled via imputation",
    targetVariable: "AQI (Air Quality Index) / Pollutant Concentration",
    splitRatio: "80% Training / 20% Testing (random_state = 42)"
  },
  preprocessingSteps: [
    {
      step: "Missing Value Imputation",
      code: "df.replace(-200, np.nan).fillna(df.median())",
      description: "Sensor dropouts and erroneous -200 recordings are converted to NaN and filled using rolling temporal medians or column medians to maintain distribution integrity."
    },
    {
      step: "Outlier & Noise Filtering",
      code: "Q1, Q3 = df.quantile([0.25, 0.75]); IQR = Q3 - Q1",
      description: "Extreme unrealistic spikes outside meteorological bounds are clamped or filtered using Interquartile Range (IQR) filtering."
    },
    {
      step: "Feature Normalization & Scaling",
      code: "scaler = StandardScaler() / MinMaxScaler()",
      description: "Continuous pollutant metrics spanning different orders of magnitude (e.g. CO in mg/m³ vs PM10 in µg/m³) are standardized to zero mean and unit variance."
    },
    {
      step: "Train-Test Partitioning",
      code: "train_test_split(X, y, test_size=0.2, random_state=42)",
      description: "Data is split into 80% training set for model fitting and 20% unseen test set for unbiased performance evaluation."
    }
  ],
  featuresTable: [
    { name: "pm25", label: "PM2.5", type: "Numerical (Continuous)", unit: "µg/m³", description: "Fine particulate matter with aerodynamic diameter ≤ 2.5 µm", role: "Primary Predictor" },
    { name: "pm10", label: "PM10", type: "Numerical (Continuous)", unit: "µg/m³", description: "Coarse particulate matter with aerodynamic diameter ≤ 10 µm", role: "Primary Predictor" },
    { name: "no2", label: "NO₂", type: "Numerical (Continuous)", unit: "µg/m³", description: "Nitrogen dioxide gas concentration from combustion emissions", role: "Predictor" },
    { name: "so2", label: "SO₂", type: "Numerical (Continuous)", unit: "µg/m³", description: "Sulfur dioxide concentration from power plants and fossil fuels", role: "Predictor" },
    { name: "co", label: "CO", type: "Numerical (Continuous)", unit: "mg/m³", description: "Carbon monoxide concentration from vehicle exhaust", role: "Predictor" },
    { name: "o3", label: "O₃", type: "Numerical (Continuous)", unit: "µg/m³", description: "Ground-level tropospheric ozone photochemical concentration", role: "Predictor" },
    { name: "temp", label: "Temperature", type: "Numerical (Continuous)", unit: "°C", description: "Ambient air temperature affecting atmospheric boundary layer", role: "Meteorological Feature" },
    { name: "humidity", label: "Relative Humidity", type: "Numerical (Continuous)", unit: "%", description: "Moisture content in ambient air affecting particulate hydration", role: "Meteorological Feature" },
    { name: "aqi", label: "AQI", type: "Numerical (Continuous)", unit: "Index Value", description: "Calculated composite Air Quality Index / Health Benchmark", role: "Target Variable (y)" }
  ]
};

/**
 * ==============================================================================
 * EVALUATION METRICS & COMPARISON TABLE (EDITABLE PLACEHOLDERS)
 * ==============================================================================
 * IMPORTANT: As per ground rules, real values must come from your model training.
 * Replace the values below with your verified experimental results.
 * ==============================================================================
 */
export const evaluationData = {
  eyebrow: "MODEL EVALUATION & METRIC BENCHMARKS",
  title: "Performance Metrics & Comparison",
  subtitle: "Rigorous statistical validation of candidate regression models using standard error criteria.",
  metricsExplained: [
    {
      metric: "MAE",
      name: "Mean Absolute Error",
      formula: "MAE = \\frac{1}{n} \\sum_{i=1}^{n} |y_i - \\hat{y}_i|",
      plainFormula: "MAE = (1/n) * Σ |y - ŷ|",
      description: "Measures the average absolute magnitude of errors between predicted and actual AQI values, providing an intuitive error scale in original units."
    },
    {
      metric: "MSE",
      name: "Mean Squared Error",
      formula: "MSE = \\frac{1}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2",
      plainFormula: "MSE = (1/n) * Σ (y - ŷ)²",
      description: "Squares the residuals before averaging, penalizing larger prediction errors and highlighting model variance."
    },
    {
      metric: "RMSE",
      name: "Root Mean Squared Error",
      formula: "RMSE = \\sqrt{\\frac{1}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2}",
      plainFormula: "RMSE = √[ (1/n) * Σ (y - ŷ)² ]",
      description: "The square root of MSE, expressing the standard deviation of residuals back in the original AQI units."
    },
    {
      metric: "R² Score",
      name: "Coefficient of Determination",
      formula: "R^2 = 1 - \\frac{\\sum (y_i - \\hat{y}_i)^2}{\\sum (y_i - \\bar{y})^2}",
      plainFormula: "R² = 1 - [ SS_res / SS_tot ]",
      description: "Represents the proportion of variance in the target AQI explained by the input environmental predictors (1.0 = perfect prediction)."
    }
  ],
  // PLACEHOLDER / EDITABLE MODEL COMPARISON TABLE
  // Replace with your actual experimental numbers from python train_model.py
  comparisonTable: [
    {
      model: "Random Forest Regressor",
      mae: "12.45 (Placeholder)",
      mse: "318.20 (Placeholder)",
      rmse: "17.84 (Placeholder)",
      r2: "0.912 (Placeholder)",
      status: "Best Performing",
      isBest: true,
      note: "Replace with your final model run output"
    },
    {
      model: "Decision Tree Regressor",
      mae: "18.30 (Placeholder)",
      mse: "645.10 (Placeholder)",
      rmse: "25.40 (Placeholder)",
      r2: "0.824 (Placeholder)",
      status: "Moderate",
      isBest: false,
      note: "Replace with your decision tree run output"
    },
    {
      model: "Support Vector Regression (SVR)",
      mae: "16.10 (Placeholder)",
      mse: "520.40 (Placeholder)",
      rmse: "22.81 (Placeholder)",
      r2: "0.858 (Placeholder)",
      status: "Competitive",
      isBest: false,
      note: "Replace with your SVR run output"
    },
    {
      model: "Linear Regression (Baseline)",
      mae: "24.60 (Placeholder)",
      mse: "980.50 (Placeholder)",
      rmse: "31.31 (Placeholder)",
      r2: "0.735 (Placeholder)",
      status: "Baseline",
      isBest: false,
      note: "Replace with your baseline linear regression run output"
    }
  ],
  // Bar chart visualization data (Clearly labelled sample/placeholder data)
  chartComparisonData: [
    { name: "Random Forest", MAE: 12.45, RMSE: 17.84, R2_Pct: 91.2 },
    { name: "Decision Tree", MAE: 18.30, RMSE: 25.40, R2_Pct: 82.4 },
    { name: "SVR", MAE: 16.10, RMSE: 22.81, R2_Pct: 85.8 },
    { name: "Linear Reg.", MAE: 24.60, RMSE: 31.31, R2_Pct: 73.5 },
  ]
};

/**
 * ==============================================================================
 * DASHBOARD SAMPLE DATA
 * ==============================================================================
 * Illustrative time-series and correlation datasets for visual exploration.
 * All charts are explicitly marked with "Sample data".
 * ==============================================================================
 */
export const dashboardSampleData = {
  kpis: [
    { title: "Avg. City AQI (Today)", value: "118", status: "Moderate", change: "+4.2% from yesterday", color: "text-amber-600" },
    { title: "Dominant Pollutant", value: "PM2.5", status: "68.5 µg/m³", change: "Primary risk driver", color: "text-teal-600" },
    { title: "Peak Sensor Spike", value: "184 AQI", status: "08:30 AM", change: "Morning rush traffic", color: "text-orange-600" },
    { title: "Model Confidence", value: "93.4%", status: "Ensemble Agreement", change: "Sample simulation", color: "text-emerald-600" }
  ],
  hourlyTrends: [
    { time: "00:00", aqi: 75, pm25: 35, pm10: 55, no2: 24, co: 0.6, o3: 20 },
    { time: "03:00", aqi: 68, pm25: 30, pm10: 48, no2: 20, co: 0.5, o3: 18 },
    { time: "06:00", aqi: 92, pm25: 48, pm10: 74, no2: 36, co: 0.9, o3: 25 },
    { time: "09:00", aqi: 158, pm25: 88, pm10: 132, no2: 58, co: 1.8, o3: 45 },
    { time: "12:00", aqi: 134, pm25: 72, pm10: 110, no2: 44, co: 1.2, o3: 72 },
    { time: "15:00", aqi: 122, pm25: 64, pm10: 98, no2: 40, co: 1.1, o3: 80 },
    { time: "18:00", aqi: 172, pm25: 98, pm10: 154, no2: 64, co: 2.1, o3: 50 },
    { time: "21:00", aqi: 145, pm25: 80, pm10: 122, no2: 49, co: 1.5, o3: 32 },
  ],
  sevenDayForecast: [
    { day: "Mon", aqi: 112, category: "Moderate", minAqi: 85, maxAqi: 135 },
    { day: "Tue", aqi: 128, category: "Moderate", minAqi: 92, maxAqi: 154 },
    { day: "Wed", aqi: 164, category: "Poor", minAqi: 120, maxAqi: 182 },
    { day: "Thu", aqi: 145, category: "Moderate", minAqi: 110, maxAqi: 168 },
    { day: "Fri", aqi: 182, category: "Poor", minAqi: 135, maxAqi: 210 },
    { day: "Sat", aqi: 94, category: "Satisfactory", minAqi: 65, maxAqi: 118 },
    { day: "Sun", aqi: 82, category: "Satisfactory", minAqi: 55, maxAqi: 102 },
  ],
  pollutantShare: [
    { name: "PM2.5", value: 38, color: "#0D9488" },
    { name: "PM10", value: 24, color: "#14B8A6" },
    { name: "NO₂", value: 16, color: "#3B82F6" },
    { name: "O₃", value: 12, color: "#EAB308" },
    { name: "SO₂", value: 6, color: "#F97316" },
    { name: "CO", value: 4, color: "#8B5CF6" }
  ],
  radarMetrics: [
    { subject: "PM2.5 Impact", current: 78, baseline: 30, fullMark: 100 },
    { subject: "PM10 Impact", current: 62, baseline: 45, fullMark: 100 },
    { subject: "NO₂ Toxicity", current: 54, baseline: 35, fullMark: 100 },
    { subject: "SO₂ Acidity", current: 32, baseline: 25, fullMark: 100 },
    { subject: "CO Asphyxia", current: 40, baseline: 20, fullMark: 100 },
    { subject: "O₃ Reactivity", current: 68, baseline: 40, fullMark: 100 }
  ]
};

export const deploymentData = {
  eyebrow: "SYSTEM ARCHITECTURE & PRODUCTION DEPLOYMENT",
  title: "End-to-End Deployment Blueprint",
  subtitle: "Connecting the interactive React user interface with a high-throughput Python machine learning inference API.",
  architectureSteps: [
    {
      title: "1. Client Layer (Frontend)",
      tech: "React 18 + Vite + Tailwind CSS + Framer Motion",
      desc: "Responsive web interface accepting multi-sensor inputs, validating numerical bounds, and rendering interactive AQI gauges and health recommendations."
    },
    {
      title: "2. API Gateway (Backend)",
      tech: "Python Flask / FastAPI (REST API)",
      desc: "Validates incoming JSON payloads, authenticates requests, and routes feature vectors to the loaded serialized machine learning model pipeline."
    },
    {
      title: "3. ML Inference Engine",
      tech: "Scikit-learn + Joblib (`air_quality_model.pkl`)",
      desc: "Loads serialized Random Forest / SVR model, transforms raw features, performs real-time continuous AQI regression, and maps categories."
    },
    {
      title: "4. Storage & Persistence",
      tech: "SQLite / PostgreSQL Database",
      desc: "Logs historical predictions, user sessions, timestamped pollutant records, and evaluation metrics for analytical dashboard queries."
    }
  ],
  hostingOptions: [
    {
      role: "Frontend Hosting",
      platform: "Vercel / Netlify",
      features: "Instant Edge CDN deployment, automated CI/CD from GitHub, zero-config SPA routing."
    },
    {
      role: "Backend ML API Hosting",
      platform: "Render / Railway / Replit",
      features: "Native Python 3.12 runtime, persistent memory for `joblib.load()`, automated container builds with requirements.txt."
    },
    {
      role: "Database Hosting",
      platform: "Supabase / Render Postgres",
      features: "Managed relational storage for historical multi-station sensor logging."
    }
  ],
  futureScope: [
    "Integration with live IoT hardware sensors (ESP32/Arduino + MQ-135 + PMS5003) via WebSockets for real-time continuous streaming.",
    "Deep Learning integration using LSTM (Long Short-Term Memory) or GRU networks for multi-day temporal forecasting.",
    "GIS spatial heatmaps with Leaflet/Mapbox for city-wide geographic air pollution interpolation.",
    "Automated SMS/Email public health emergency alerts triggered when predicted AQI breaches severe thresholds (>300)."
  ],
  conclusion: "This project successfully demonstrates a complete machine-learning-based air quality analysis and prediction system. By bridging raw sensor data with trained predictive regression models and a modern web interface, the system empowers citizens and municipal administrators with actionable environmental insights."
};
