# GreenKisan — Smart Agricultural Support & Organic Farming Advisory Platform

**Tagline:** *Smart Farming for a Greener Tomorrow.*

GreenKisan is a responsive full-stack web application built with **React, TypeScript, Vite, Tailwind CSS, Node.js, Express, and Google Gemini API**. It helps farmers inspect crop photographs for visible disease, pest, and nutrient deficiency clues, explore balanced fertilizer and organic soil alternatives, manage 10 major crops, and practice responsible pesticide safety.

> **Database Status:** No database is connected by default. Mongoose models and backend database configuration (`backend/src/config/database.ts` and `backend/src/models/`) are pre-built so you can connect **MongoDB Atlas** cleanly when ready.

---

## Key Features

- **AI Plant Doctor (`POST /api/analyze-image`):** Drag-and-drop JPG/JPEG/PNG plant photo upload with preview, magic-byte & size validation, and live Google Gemini vision analysis returning 7 structured advisory cards (Plant Identification, Possible Disease, Pest Analysis, Nutrient Deficiency, Fertilizer Recommendation, Organic Alternatives, Preventive Measures).
- **AI Safety First:** Never fabricates fertilizer dosages or pesticide application rates; recommends laboratory soil testing where warranted and clearly communicates uncertainty when photos are unclear.
- **Fertilizer Recommendations (`GET /api/fertilizers`, `POST /api/recommendations`):** Covers Urea, DAP, NPK, Potash, Vermicompost, Farmyard Manure, Compost, Neem Cake, and Biofertilizers, directly connected to AI Plant Doctor results.
- **Crop Management (`GET /api/crops`, `GET /api/crops/:id`):** Searchable, filterable field guides for Rice, Wheat, Tomato, Potato, Maize, Cotton, Sugarcane, Ragi, Groundnut, and Chilli.
- **Pest & Disease Management (`GET /api/pests`):** Crop and symptom lookup with biological controls and Integrated Pest Management (IPM).
- **Organic Farming (`GET /api/organic-methods`):** 10 practical organic soil and natural pest control guides.
- **Pesticide Safety (`GET /api/pesticide-safety`):** PPE, label reading, storage, container disposal, pollinator care, pre-harvest intervals, and IPM hierarchy.
- **Farmer Accounts & Dashboard:** Registration, Login, Forgot Password, Profile, Previous Analysis History, Saved Recommendations, and Feedback with server-side `scrypt` password hashing.

---

## Project Structure

```text
.
├── server.ts                          # Full-stack Express + Vite dev / production dist server
├── Dockerfile                         # Google Cloud Run deployment image
├── .env.example                       # Environment variable template
├── backend/
│   └── src/
│       ├── app.ts                     # Express app, CORS, security headers, API router
│       ├── server.ts                  # Standalone backend entry point
│       ├── config/
│       │   ├── env.ts                 # Environment variable parsing
│       │   └── database.ts            # MongoDB Atlas connection helper (unconnected)
│       ├── controllers/               # Route handlers (analysis, auth, crops, fertilizers, feedback)
│       ├── data/                      # Curated agricultural knowledge catalog
│       ├── middleware/                # Multer image validation, scrypt/Bearer auth, error handling
│       ├── models/                    # MongoDB Mongoose models (User, ImageAnalysis, Crop, Recommendation, Feedback)
│       ├── routes/                    # REST API route definitions + /api/health
│       ├── services/
│       │   └── geminiService.ts       # Server-side @google/genai multimodal vision integration
│       └── utils/                     # Input validation & sanitization helpers
└── src/                               # React + TypeScript + Tailwind CSS frontend
    ├── components/                    # Botanical SVG visuals, 7-card AnalysisResultCards
    ├── context/                       # SPA navigation, in-memory auth session, AI-to-fertilizer handoff
    ├── layouts/                       # PublicLayout & DashboardLayout (sidebar)
    ├── pages/                         # Home, About, Plant Doctor, Fertilizers, Crops, Pests, Organic, Safety, Auth, Dashboard
    ├── services/                      # Typed API client
    └── types/                         # Shared frontend TypeScript definitions
```

---

## 1. Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
3. Add your `GEMINI_API_KEY` to `.env` (see Section 2).
4. Start the full-stack development server (Express API + Vite frontend on port `3000`):
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000` in your browser.
6. Verify API health:
   ```bash
   curl http://localhost:3000/api/health
   ```

---

## 2. Configuring the Gemini API Key

- The Gemini API key is accessed **only on the backend** via `process.env.GEMINI_API_KEY`.
- Never place `GEMINI_API_KEY` inside frontend files or `VITE_*` variables.
- **In Google AI Studio:** Configure `GEMINI_API_KEY` in **Settings > Secrets**.
- **Locally:** Set `GEMINI_API_KEY=your_key_here` in `.env`.
- If `GEMINI_API_KEY` is missing, AI Plant Doctor displays a clear configuration notice and never returns fake analysis results.

---

## 3. Connecting MongoDB Atlas Later

Mongoose schemas are already created in `backend/src/models/`:
- `UserModel` (`backend/src/models/User.ts`)
- `ImageAnalysisModel` (`backend/src/models/ImageAnalysis.ts`)
- `CropModel` (`backend/src/models/Crop.ts`)
- `RecommendationModel` (`backend/src/models/Recommendation.ts`)
- `FeedbackModel` (`backend/src/models/Feedback.ts`)

When you are ready to connect MongoDB Atlas:
1. Create a cluster in [MongoDB Atlas](https://www.mongodb.com/atlas) and copy your connection string.
2. Add it to `.env` (or Cloud Run Secrets):
   ```env
   MONGODB_URI="mongodb+srv://<username>:<password>@<cluster-url>/greenkisan?retryWrites=true&w=majority"
   ```
3. Uncomment the `mongoose.connect(...)` block in `backend/src/config/database.ts`.
4. Call `await connectToMongoDB()` during startup in `server.ts` (and `backend/src/server.ts`).
5. Replace the volatile in-memory session maps in `analysisController.ts`, `authController.ts`, `fertilizerController.ts`, and `feedbackController.ts` with queries against the Mongoose models.

---

## 4. Building the Frontend for Production

```bash
npm run build
```

This outputs the optimized static frontend bundle into `dist/`, which `server.ts` automatically serves when `NODE_ENV=production`.

---

## 5. Deploying to Google Cloud Run

Ensure you have the [Google Cloud CLI (`gcloud`)](https://cloud.google.com/sdk/docs/install) authenticated and your project selected.

```bash
gcloud run deploy greenkisan \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars "NODE_ENV=production" \
  --set-secrets "GEMINI_API_KEY=GEMINI_API_KEY:latest"
```

Cloud Run automatically injects `PORT` (default `8080` in `Dockerfile`), builds the container using `Dockerfile`, serves the React frontend and Express `/api/*` backend together on the same origin, and supports readiness probes against `/api/health`.

---

## 6. Configuring Production Environment Variables

| Variable | Scope | Required | Description |
| --- | --- | --- | --- |
| `PORT` | Backend | Yes (auto-set on Cloud Run) | Server listening port (`3000` local, `8080` Cloud Run). |
| `GEMINI_API_KEY` | Backend | Yes | Google Gemini API key (store via Cloud Run Secret Manager / AI Studio Secrets). |
| `MONGODB_URI` | Backend | Optional (later) | MongoDB Atlas SRV connection string when ready to enable persistence. |
| `CORS_ORIGIN` | Backend | Optional | Comma-separated list of allowed frontend origins if hosting frontend separately. |
| `APP_URL` | Backend | Optional | Public URL of the deployed web app. |
| `VITE_API_BASE_URL` | Frontend | Optional | Leave empty when served from the same Express server; set to backend URL if deployed separately. |


## 7. Testing practice

Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.