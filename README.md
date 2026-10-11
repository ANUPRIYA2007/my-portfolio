# 🎓 Anupriya R. — Student Evidence Portfolio

A complete, production-quality **Student Evidence Portfolio Website** engineered for **Anupriya R.** (B.Tech Information Technology, R.M.D Engineering College) satisfying institutional portfolio requirements while reproducing the cinematic, scroll-controlled 3D character experience.

---

## 🌟 Key Features

1. **Cinematic System Initialization Preloader**: Staged boot sequence with animated percentage, progress indicator, and system telemetry with timeout safety fallback.
2. **Scroll-Pinned 3D Hero (Category 01)**: Powered by Three.js and GSAP ScrollTrigger, rotating a 3D character through 360 degrees in place as the user scrolls, synchronized with 5 distinct headline stages.
3. **Graceful 3D Studio Mannequin Fallback**: When `public/models/portfolio-person.glb` is provided, it loads automatically; otherwise, an elegant procedural studio avatar renders seamlessly with full shadow and rotation physics.
4. **Complete 16 College Portfolio Categories**:
   - `01. Cover Page` — Cinematic 360° scrub hero with CTA buttons
   - `02. Student Profile` — CGPA 8.19/10, Higher Secondary 81.67%, verified academic narrative
   - `03. Resume` — Curriculum vitae summary, interactive modal, and PDF download
   - `04. Professional Profiles` — LinkedIn, HackerRank, LeetCode (general directory status), and GitHub
   - `05. Certifications & Online Learning` — Oracle SQL & AI, OCI Foundations, ServiceNow, Infosys Springboard
   - `06. Projects` — Projects A through E (Crop Dairy, Cooperative Gig, Assignment System, Eco Bazaar, Bridge360)
   - `07. Internships` — Infosys (JAVA Intern) & AICTE EduSkills (ServiceNow Virtual Intern)
   - `08. Industrial Training` — Curricular technical immersion and industry partner exposure
   - `09. Hackathons & Competitions` — Smart Edge Hackathon finalist, HackVriksh 2025 finalist
   - `10. Coding & Problem Solving` — HackerRank badges and Java & DSA highlights
   - `11. Aptitude Scores` — AMCAT & SVAR institutional compliance and privacy policy
   - `12. Teamwork & Leadership` — Student coordinator and project leadership activities
   - `13. Workshops & Seminars` — Generative AI, cloud microservices, and modern web architectures
   - `14. Research & Publications` — AI-Powered Voice-Controlled Home Automation Hub prototype
   - `15. Awards & Achievements` — Best Performing Student (RHP), Gold Medals in Table Tennis & Yoga
   - `16. Other Evidence` — Open-source Git workflows and cross-domain engineering evidence
5. **Verified Contact Section & Footer**: Direct `mailto:anupriyarajaraman07@gmail.com` link, Kumbakonam location, and institutional degree focus.
6. **Accessible Document Viewer**: Universal modal with document previews, tab opens, and downloads.

---

## 🛠️ Technology Stack

- **Framework**: React 18 + Vite (JavaScript & JSX)
- **3D Graphics**: Three.js (WebGL, GLTFLoader, Studio Lighting)
- **Animation**: GSAP + GSAP ScrollTrigger
- **Icons**: Lucide React
- **Styling**: Vanilla CSS3 Custom Properties (Charcoal & Warm-Neutral Cinematic Palette)

---

## 🚀 How to Run Locally

### 1. Prerequisites
Ensure Node.js (v18+) and npm are available.
*(If using NVM on Windows: `nvm use 20.19.4`)*

### 2. Start the Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

### 3. Production Build
```bash
npm run build
```
The optimized bundle will be created in the `dist/` directory.

---

## 📂 Asset Placement Guide

Place your personal files in the following folders:

| Asset | Path | Description |
| :--- | :--- | :--- |
| **3D Model** | `public/models/portfolio-person.glb` | Custom 3D female character model (.glb) |
| **Resume** | `public/documents/resume.pdf` | Approved academic curriculum vitae |
| **Certificates** | `public/documents/certificates/` | PDF certificate documents |
| **Publications** | `public/documents/publications/` | Research abstracts and project reports |

---

## 🌐 Deployment to GitHub Pages

1. In `vite.config.js`, set `base: '/my-portfolio/'`:
   ```js
   export default defineConfig({
     base: '/my-portfolio/',
     plugins: [react()]
   });
   ```
2. Build and push to your GitHub repository:
   ```bash
   git add .
   git commit -m "feat: complete cinematic student evidence portfolio"
   git push origin main
   ```
3. In GitHub repo **Settings** > **Pages**, choose the deployment source or set up GitHub Actions with Vite.

---

## 📄 License

This project is licensed under the MIT License © 2026 Anupriya R.
