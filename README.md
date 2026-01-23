# 🚀 TaskFlow - GitHub Actions Lab Demo

A full-stack task management app with **8 distinct GitHub workflows** designed to teach GitHub Actions concepts through hands-on exercises. change

![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-8_Workflows-2088FF?logo=github-actions)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Express](https://img.shields.io/badge/Express-4.18-000000?logo=express)

## 📚 What You'll Learn

| Workflow | Concept | Key Features |
|----------|---------|--------------|
| 01 - Hello Actions | YAML Structure | `name`, `on`, `jobs`, `steps`, `run` |
| 02 - PR Gatekeeper | Triggers & Jobs | `pull_request`, parallel jobs, `needs` |
| 03 - Nightly Reporter | Scheduled Workflows | `schedule`, cron syntax, GitHub API |
| 04 - Manual Deploy | Manual Triggers | `workflow_dispatch`, inputs, conditionals |
| 05 - Matrix Testing | Matrix Strategy | Multi-version testing, `fail-fast` |
| 06 - Build Pipeline | Artifacts | `upload-artifact`, `download-artifact`, sequential jobs |
| 07 - Secrets Demo | Secrets & Env | `secrets`, `env`, masking |
| 08 - Self-Hosted | Runners | `runs-on`, self-hosted setup |

## 🏃 Quick Start

### Backend (Express.js API)
```bash
cd backend
npm install
npm run dev
# → http://localhost:3001
```

### Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

## 🧪 Running Tests

```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test

# Linting
cd backend && npm run lint
cd frontend && npm run lint
```

## 🔧 Setup for Workflow Demos

### Secrets Required (for Workflow 7)
Add these in **Settings → Secrets and variables → Actions**:
- `DEMO_API_KEY` - Any value (e.g., `sk-demo-12345`)
- `DEMO_DATABASE_URL` - Any value (e.g., `postgres://demo`)

### Labels for Issues (for Workflow 3)
Create labels: `automated`, `health-report`

## 📁 Project Structure

```
taskflow/
├── frontend/                 # React app (Vite)
│   ├── src/
│   │   ├── App.jsx          # Main component
│   │   ├── App.css          # Styles
│   │   └── App.test.jsx     # Tests
│   └── package.json
├── backend/                  # Express.js API
│   ├── src/
│   │   ├── index.js         # Server & routes
│   │   └── index.test.js    # API tests
│   └── package.json
├── .github/workflows/        # 8 demo workflows
│   ├── 01-hello-actions.yml
│   ├── 02-pr-checks.yml
│   ├── 03-nightly-report.yml
│   ├── 04-manual-deploy.yml
│   ├── 05-matrix-tests.yml
│   ├── 06-build-pipeline.yml
│   ├── 07-secrets-demo.yml
│   └── 08-self-hosted.yml
└── docs/
    └── LAB_EXERCISES.md      # Student exercises
```

## 📖 Lab Exercises

See [docs/LAB_EXERCISES.md](docs/LAB_EXERCISES.md) for step-by-step exercises for each workflow.

## 🎓 Lecture Mapping

| Lecture Section | Demo Workflow |
|-----------------|---------------|
| B. Workflows | 01 - Hello Actions |
| C. Triggers/Events | 02, 03, 04 |
| D. Jobs | 02, 06 |
| E. Runners | 06, 08 |
| F. Building Blocks | 05, 07 |

---

Built for **GitHub Actions & Automation Pipelines** Lab
