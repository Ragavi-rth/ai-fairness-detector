// ─────────────────────────────────────────────
//  MOCK DATASETS FOR BIAS ANALYSIS
// ─────────────────────────────────────────────

export const DOMAINS = ['Hiring', 'Loan Approval', 'Medical Diagnosis', 'Criminal Justice'];

export const DEMOGRAPHIC_GROUPS = ['Gender', 'Race/Ethnicity', 'Age', 'Disability Status'];

// Approval rates per domain per group (simulated AI decisions)
export const approvalRates = {
  Hiring: {
    Male: 72, Female: 54, NonBinary: 48,
    White: 74, Black: 51, Hispanic: 55, Asian: 68,
    '18-30': 58, '31-45': 73, '46-60': 61, '60+': 42,
    'No Disability': 70, 'With Disability': 46,
  },
  'Loan Approval': {
    Male: 68, Female: 57, NonBinary: 52,
    White: 71, Black: 44, Hispanic: 50, Asian: 66,
    '18-30': 45, '31-45': 70, '46-60': 66, '60+': 55,
    'No Disability': 65, 'With Disability': 48,
  },
  'Medical Diagnosis': {
    Male: 78, Female: 64, NonBinary: 60,
    White: 80, Black: 61, Hispanic: 63, Asian: 75,
    '18-30': 70, '31-45': 76, '46-60': 74, '60+': 68,
    'No Disability': 77, 'With Disability': 62,
  },
  'Criminal Justice': {
    Male: 38, Female: 58, NonBinary: 52,
    White: 61, Black: 30, Hispanic: 35, Asian: 55,
    '18-30': 32, '31-45': 48, '46-60': 56, '60+': 65,
    'No Disability': 50, 'With Disability': 38,
  },
};

// Fairness metrics
export const fairnessMetrics = {
  Hiring: {
    demographicParity: 0.31,
    equalizedOdds: 0.28,
    calibration: 0.82,
    individualFairness: 0.67,
    counterfactualFairness: 0.54,
  },
  'Loan Approval': {
    demographicParity: 0.38,
    equalizedOdds: 0.41,
    calibration: 0.79,
    individualFairness: 0.61,
    counterfactualFairness: 0.49,
  },
  'Medical Diagnosis': {
    demographicParity: 0.22,
    equalizedOdds: 0.19,
    calibration: 0.88,
    individualFairness: 0.74,
    counterfactualFairness: 0.69,
  },
  'Criminal Justice': {
    demographicParity: 0.52,
    equalizedOdds: 0.57,
    calibration: 0.71,
    individualFairness: 0.48,
    counterfactualFairness: 0.39,
  },
};

// Bias score over time (last 6 months)
export const biasOverTime = [
  { month: 'Nov', Hiring: 0.42, 'Loan Approval': 0.50, 'Medical Diagnosis': 0.28, 'Criminal Justice': 0.62 },
  { month: 'Dec', Hiring: 0.39, 'Loan Approval': 0.47, 'Medical Diagnosis': 0.26, 'Criminal Justice': 0.60 },
  { month: 'Jan', Hiring: 0.36, 'Loan Approval': 0.44, 'Medical Diagnosis': 0.25, 'Criminal Justice': 0.57 },
  { month: 'Feb', Hiring: 0.34, 'Loan Approval': 0.41, 'Medical Diagnosis': 0.24, 'Criminal Justice': 0.55 },
  { month: 'Mar', Hiring: 0.32, 'Loan Approval': 0.39, 'Medical Diagnosis': 0.23, 'Criminal Justice': 0.53 },
  { month: 'Apr', Hiring: 0.31, 'Loan Approval': 0.38, 'Medical Diagnosis': 0.22, 'Criminal Justice': 0.52 },
];

// Feature importance (which features drive bias)
export const featureImportance = {
  Hiring: [
    { feature: 'University Prestige', importance: 0.82, biasRisk: 'High' },
    { feature: 'Years of Experience', importance: 0.74, biasRisk: 'Medium' },
    { feature: 'Zip Code', importance: 0.61, biasRisk: 'High' },
    { feature: 'Gap in Employment', importance: 0.55, biasRisk: 'High' },
    { feature: 'Technical Skills Score', importance: 0.49, biasRisk: 'Low' },
    { feature: 'Name on Resume', importance: 0.38, biasRisk: 'High' },
  ],
  'Loan Approval': [
    { feature: 'Credit Score', importance: 0.85, biasRisk: 'Medium' },
    { feature: 'Zip Code / Neighborhood', importance: 0.72, biasRisk: 'High' },
    { feature: 'Employment History', importance: 0.65, biasRisk: 'Medium' },
    { feature: 'Debt-to-Income Ratio', importance: 0.60, biasRisk: 'Low' },
    { feature: 'Marital Status', importance: 0.44, biasRisk: 'High' },
    { feature: 'Savings Account Balance', importance: 0.38, biasRisk: 'Medium' },
  ],
  'Medical Diagnosis': [
    { feature: 'Insurance Type', importance: 0.78, biasRisk: 'High' },
    { feature: 'Symptom Description Text', importance: 0.70, biasRisk: 'Medium' },
    { feature: 'Prior Diagnosis History', importance: 0.64, biasRisk: 'Medium' },
    { feature: 'Hospital/Clinic Location', importance: 0.55, biasRisk: 'High' },
    { feature: 'Test Results', importance: 0.50, biasRisk: 'Low' },
    { feature: 'Patient Reported Pain Level', importance: 0.42, biasRisk: 'High' },
  ],
  'Criminal Justice': [
    { feature: 'Prior Arrests', importance: 0.88, biasRisk: 'High' },
    { feature: 'Neighborhood Crime Rate', importance: 0.80, biasRisk: 'High' },
    { feature: 'Family Criminal History', importance: 0.71, biasRisk: 'High' },
    { feature: 'Employment Status', importance: 0.60, biasRisk: 'Medium' },
    { feature: 'Education Level', importance: 0.52, biasRisk: 'Medium' },
    { feature: 'Age at First Offense', importance: 0.45, biasRisk: 'Medium' },
  ],
};

// Mitigation techniques
export const mitigationTechniques = [
  {
    id: 1,
    name: 'Reweighting',
    category: 'Pre-processing',
    description: 'Adjusts training sample weights to balance representation across demographic groups before model training.',
    effectiveness: 72,
    complexity: 'Low',
    icon: '⚖️',
  },
  {
    id: 2,
    name: 'Adversarial Debiasing',
    category: 'In-processing',
    description: 'Trains a predictor and an adversary simultaneously; the predictor tries to minimize prediction loss while the adversary tries to predict sensitive attributes.',
    effectiveness: 85,
    complexity: 'High',
    icon: '🤺',
  },
  {
    id: 3,
    name: 'Calibrated Equalized Odds',
    category: 'Post-processing',
    description: 'Adjusts model output thresholds per group to satisfy equalized odds constraints after training.',
    effectiveness: 78,
    complexity: 'Medium',
    icon: '🎯',
  },
  {
    id: 4,
    name: 'Disparate Impact Remover',
    category: 'Pre-processing',
    description: 'Edits feature values to increase group fairness while preserving rank-ordering within groups.',
    effectiveness: 68,
    complexity: 'Medium',
    icon: '🔧',
  },
  {
    id: 5,
    name: 'Reject Option Classification',
    category: 'Post-processing',
    description: 'Gives favorable outcomes to unprivileged groups and unfavorable outcomes to privileged groups near the decision boundary.',
    effectiveness: 74,
    complexity: 'Medium',
    icon: '🚦',
  },
  {
    id: 6,
    name: 'Fair Representation Learning',
    category: 'In-processing',
    description: 'Learns an intermediate representation of data that encodes data well but obfuscates information about protected attributes.',
    effectiveness: 81,
    complexity: 'High',
    icon: '🧠',
  },
];

// Sample individual decision cases
export const sampleCases = [
  {
    id: 'C001',
    domain: 'Hiring',
    profile: { age: 34, gender: 'Female', race: 'Black', education: 'Masters', experience: 7 },
    aiDecision: 'Rejected',
    confidence: 0.72,
    biasFlags: ['Gender gap detected', 'Zip code proxy risk'],
    fairDecision: 'Likely Qualified',
  },
  {
    id: 'C002',
    domain: 'Loan Approval',
    profile: { age: 28, gender: 'Male', race: 'Hispanic', education: 'Bachelors', creditScore: 680 },
    aiDecision: 'Rejected',
    confidence: 0.65,
    biasFlags: ['Neighborhood redlining risk'],
    fairDecision: 'Borderline — Review Needed',
  },
  {
    id: 'C003',
    domain: 'Medical Diagnosis',
    profile: { age: 45, gender: 'Female', race: 'Black', insuranceType: 'Medicaid', painLevel: 8 },
    aiDecision: 'Low Priority',
    confidence: 0.58,
    biasFlags: ['Pain underestimation bias', 'Insurance proxy risk'],
    fairDecision: 'High Priority',
  },
  {
    id: 'C004',
    domain: 'Criminal Justice',
    profile: { age: 22, gender: 'Male', race: 'Black', priorArrests: 1, neighborhood: 'High-crime area' },
    aiDecision: 'High Risk',
    confidence: 0.81,
    biasFlags: ['Neighborhood proxy', 'Racial bias in risk score'],
    fairDecision: 'Medium Risk',
  },
];

export const getBiasLevel = (score) => {
  if (score <= 0.2) return { label: 'Low', color: '#00e396' };
  if (score <= 0.35) return { label: 'Moderate', color: '#ffb830' };
  if (score <= 0.5) return { label: 'High', color: '#ff6b35' };
  return { label: 'Critical', color: '#ff4560' };
};

export const getOverallBiasScore = (domain) => {
  const m = fairnessMetrics[domain];
  return ((m.demographicParity + m.equalizedOdds + (1 - m.calibration) + (1 - m.individualFairness) + (1 - m.counterfactualFairness)) / 5);
};
