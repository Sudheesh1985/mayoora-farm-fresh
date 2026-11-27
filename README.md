# Mayoora Farm Fresh – Business Website

Official business showcase website for **Mayoora Farm Fresh**, a poultry farm and fresh/frozen meat & vegetable supplier based in Kerala, India.

## Project Structure

```text
mayoora-farm-fresh/
├── .venv/                  # Python virtual environment (reserved for future backend)
├── backend/                # Reserved for future Python backend
├── frontend/               # Next.js (TypeScript + Tailwind CSS) application
│   ├── public/images/      # Optimized farm & product photography
│   ├── src/
│   │   ├── app/            # App Router pages (Home, About, Products, Contact, SEO)
│   │   ├── components/     # Reusable UI & WhatsApp components
│   │   ├── config/         # Centralized business & WhatsApp configuration
│   │   └── data/           # Product catalog & categories
│   └── package.json
├── requirements.txt        # Future Python backend dependencies
├── .gitignore
└── README.md
```

## Prerequisites

- **Node.js** 20+ and **npm**
- **Python** 3.10+ (for `.venv` virtual environment)

## Getting Started (Frontend)

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies (if not already installed):

   ```bash
   npm install
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
cd frontend
npm run lint
npm run build
npm run start
```

## Python Virtual Environment (Future Backend)

A Python virtual environment is pre-created at `.venv/`. To activate it when working on future backend services:

- **Windows (PowerShell):**
  ```powershell
  .\.venv\Scripts\Activate.ps1
  ```
- **macOS / Linux:**
  ```bash
  source .venv/bin/activate
  ```

## Configuration

Update business contact details, address, and the WhatsApp number in one place:

- `frontend/src/config/business.ts`

Product categories and sample catalog items can be updated in:

- `frontend/src/data/products.ts`

## Deployment

The `frontend/` Next.js application is ready to deploy on low-cost platforms such as **Vercel**, **Netlify**, or **Cloudflare Pages** (set the root directory to `frontend`).

