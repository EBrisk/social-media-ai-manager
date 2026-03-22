# 🚀 AI Social Media Management SaaS

A professional, local-first Social Media Management application featuring a multi-variant post composer, an interactive AI drafting flow, and comprehensive workspace management. Built with Next.js App Router, Prisma, and customized for RTL (Hebrew).

## ✨ Features

- **Multi-Brand Workspace Management:** Easily toggle between different businesses, assign unique colors, and manage active workspaces.
- **AI Iteration Flow:** Type a concept and let the AI simulate 3 text and 3 targeted image variations. Pick the best combo with a click.
- **Smart Composer UI:** Draft the base content and automatically preview modifications targeted specifically at Facebook, LinkedIn, and Instagram.
- **Local SQLite Integration:** Zero-setup required database using Prisma 6. All drafts and statuses securely saved to your local `dev.db`.
- **RTL & Dark Mode:** Native Right-to-Left alignment for Hebrew logic overlaid with a premium glassmorphic dark-mode UI.

## 🛠 Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Database:** Prisma ORM 6 + SQLite
- **Styling:** CSS Modules + Vanilla CSS Variables (Glassmorphism)
- **Language:** TypeScript

## 📦 Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Generate Prisma Client:**
   ```bash
   npx prisma generate
   ```

3. **Run the Development Server:**
   ```bash
   npm run dev
   ```

4. **Open Application:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📌 Architecture Highlights
- API routes located in `src/app/api/` manage Database connections cleanly.
- Background sync saves drafted variations per active Workspace.
- Next.js dynamic Route Handlers are used for all REST requests (e.g. `DELETE /api/workspaces/[id]`).

## 🔮 Future Roadmap (Phase 4 & 5)
- Interactive Drag & Drop Unified Calendar based on workspace color tags.
- Direct OAuth integrations with Facebook, LinkedIn, and Instagram APIs for automated publishing.

---
*Created as part of an Advanced Agentic Coding capability showcase.*
