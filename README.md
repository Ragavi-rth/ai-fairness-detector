# ⚖️ Unbiased AI — Fairness & Bias Detection Platform

> **Problem Statement:** Computer programs now make life-changing decisions about who gets a job, a bank loan, or even medical care. However, if these programs learn from flawed or unfair historical data, they will repeat and amplify those exact same discriminatory mistakes.

This project is a full React dashboard that detects, visualizes, and proposes mitigations for AI bias across real-world decision domains.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Navigation header with live clock
│   ├── Overview.jsx        # Landing page with domain cards & stats
│   ├── BiasAnalysis.jsx    # Approval rate charts, disparity alerts, feature importance
│   ├── FairnessMetrics.jsx # Radar chart, metric cards, cross-domain comparison
│   ├── Mitigation.jsx      # Bias mitigation techniques with pipeline view
│   └── CaseReview.jsx      # Individual case auditing + bias simulator
├── data/
│   └── mockData.js         # Simulated datasets for 4 AI decision domains
├── App.js                  # Root component with tab routing
├── index.js                # React entry point
└── index.css               # Global styles & design system
```

---

## 🧭 Features

### 1. Overview Dashboard
- Live decision counter, bias statistics
- Domain cards for Hiring, Loan Approval, Medical Diagnosis, Criminal Justice
- Clickable domains navigate to Bias Analysis
- Explanatory callout on why AI bias matters

### 2. Bias Analysis
- **Approval rate bar charts** by demographic group (Gender, Race, Age, Disability)
- **80% Rule** (Adverse Impact Ratio) reference line
- **Bias trend over 6 months** line chart across all domains
- **Feature importance** with proxy risk labels (High/Medium/Low)
- Dynamic domain and demographic group selectors
- Automatic disparity alerts when gap exceeds threshold

### 3. Fairness Metrics
- Five fairness definitions: Demographic Parity, Equalized Odds, Calibration, Individual Fairness, Counterfactual Fairness
- Pass/Fail badges against industry thresholds
- Radar chart for overall fairness profile
- Cross-domain comparison bar chart
- Note on the Fairness Impossibility Theorem

### 4. Mitigation Strategies
- Six bias mitigation techniques across Pre/In/Post-processing stages
- ML pipeline visual showing where each technique is applied
- Effectiveness scores and complexity ratings
- Expandable detail panels
- Note on trade-offs and no-silver-bullet reality

### 5. Case Review + Bias Simulator
- Four sample individual cases with full profiles and bias flags
- Side-by-side AI decision vs fair assessment
- **Interactive Bias Simulator**: Enter age, gender, race, education, experience
  - See the biased score vs debiased result
  - Specific flags showing how demographics affect the score

---

## 📊 Data

All data is simulated (`src/data/mockData.js`) for demonstration purposes. In a real deployment, you would connect to:
- Your ML model's prediction outputs
- Demographic metadata
- Historical decision logs

---

## 🎨 Design System

| Variable | Description |
|----------|-------------|
| `--bg-primary` | Deep dark background (#07070d) |
| `--accent-violet` | Primary brand (#7c5cfc) |
| `--accent-cyan` | Status / positive (#00e5cc) |
| `--accent-amber` | Warning (#ffb830) |
| `--accent-red` | Danger / bias (#ff4560) |
| `--font-display` | Syne (headings, UI) |
| `--font-mono` | IBM Plex Mono (labels, data) |
| `--font-serif` | Instrument Serif (hero italic) |

---

## 📚 References

- Chouldechova, A. (2017). Fair prediction with disparate impact: A study of bias in recidivism prediction instruments.
- Kleinberg, J., Mullainathan, S., & Raghavan, M. (2016). Inherent trade-offs in the fair determination of risk scores.
- Hardt, M., Price, E., & Srebro, N. (2016). Equality of Opportunity in Supervised Learning.
- Barocas, S., Hardt, M., & Narayanan, A. (2019). Fairness and Machine Learning. fairmlbook.org

---

## ⚠️ Important Note

This is an educational demonstration. Detecting and mitigating AI bias in production systems requires:
- Real data auditing
- Community engagement with affected groups  
- Legal compliance expertise
- Ongoing monitoring
- Human oversight mechanisms

Technical solutions alone are insufficient — organizational accountability is equally essential.

---

*Built as a full-stack educational platform for understanding AI fairness.*
