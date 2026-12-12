# Arctic Cap — Developer Portfolio

A clean, modern, and easy-to-maintain personal developer portfolio built with **React (Vite)**, **Tailwind CSS**, and **Leaflet (`react-leaflet`)** using an **Arctic Cap / Icy Winter** palette (`#0B132B`, `#1C2541`, `#F8FAFC`, `#38BDF8`, `#BAE6FD`).

## Project Structure

```text
arctic-portfolio/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── data/
    │   └── portfolioData.js   <-- Edit all your personal info, map coords, projects & certs here
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── OperatingBaseMap.jsx
        ├── ProjectsSection.jsx
        ├── ProjectCard.jsx
        ├── CertificatesSection.jsx
        ├── CertificateModal.jsx
        └── Footer.jsx
```

## Run Locally

1. Install **Node.js (LTS)** from [https://nodejs.org/](https://nodejs.org/) if you haven't already.
2. Open a terminal inside `arctic-portfolio`:

```bash
cd "C:\Users\sahus\OneDrive\Desktop\arctic-portfolio"
npm install
npm run dev
```

3. Open the local URL shown in your terminal (typically `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview
```

## Customization Guide

Open `src/data/portfolioData.js` to update:
- **Hero (`profileData`)**: Your Name, Role, 2-line bio, Resume path (`/public/resume.pdf`), GitHub, LinkedIn, and Contact email.
- **Operating Base (`operatingBaseData`)**: City, Region, `[latitude, longitude]` coordinates (default: Hyderabad, Telangana, India), timezone, and availability status.
- **Projects (`projectsData`)**: 9 dedicated project slots across `Full-Stack`, `Frontend`, and `Tools/APIs`.
- **Certificates (`certificatesData`)**: 6 dedicated certificate slots with verification modal and credential URLs.
