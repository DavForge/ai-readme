export interface ProjectOptions {
  title: string;
  description: string;
  projectType: string; // 'nextjs' | 'flutter' | 'python' | 'cli' | 'react' | 'general'
  language: 'en' | 'fr' | 'es';
  tone: 'professional' | 'developer' | 'concise';
  includeBadges: boolean;
  includeStructure: boolean;
  includeFeatures: boolean;
  codeSnippet: string;
  projectNumber?: number;
}

export function generateFallbackReadme(opts: ProjectOptions): string {
  const isFr = opts.language === 'fr';
  const isEs = opts.language === 'es';

  const pNumber = opts.projectNumber || 7;
  const projectTitle = opts.title.trim() || 'Awesome Project';
  const description = opts.description.trim() ||
    (isFr ? 'Un outil puissant et moderne pour les développeurs.' : 'A powerful modern tool for developers.');

  let badges = '';
  if (opts.includeBadges) {
    if (opts.projectType === 'flutter') {
      badges = `![Flutter](https://img.shields.io/badge/Flutter-3.35+-02569B?style=flat-square&logo=flutter)
  ![Dart](https://img.shields.io/badge/Dart-3.9-0175C2?style=flat-square&logo=dart)
  ![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
  ![DevForge](https://img.shields.io/badge/DevForge-Project_${pNumber < 10 ? '0' + pNumber : pNumber}-58A6FF?style=flat-square)`;
    } else if (opts.projectType === 'python') {
      badges = `![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=flat-square&logo=python)
  ![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=flat-square&logo=fastapi)
  ![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
  ![DevForge](https://img.shields.io/badge/DevForge-Project_${pNumber < 10 ? '0' + pNumber : pNumber}-58A6FF?style=flat-square)`;
    } else {
      badges = `![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
  ![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
  ![DevForge](https://img.shields.io/badge/DevForge-Project_${pNumber < 10 ? '0' + pNumber : pNumber}-58A6FF?style=flat-square)`;
    }
  }

  // Header
  let header = `<div align="center">
  <h1>🤖 ${projectTitle}</h1>
  <p><strong>${description}</strong></p>

  ${badges}

  [${isFr ? 'Démo Live' : 'Demo Live'}](#) · [${isFr ? 'Signaler un Bug' : 'Report Bug'}](issues)
</div>

---`;

  // Features
  let featuresSection = '';
  if (opts.includeFeatures) {
    if (isFr) {
      featuresSection = `\n\n## ✨ Fonctionnalités

| Fonctionnalité | Description |
|----------------|-------------|
| ⚡ **Haute Performance** | Exécution rapide et légère sans dépendances superflues |
| 🎨 **Interface Soignée** | Thème sombre DevForge moderne et réactif |
| 🔒 **Confidentialité** | Tout fonctionne localement et en toute sécurité |
| 📦 **Exportation** | Sauvegarde et exportation des résultats en 1 clic |`;
    } else {
      featuresSection = `\n\n## ✨ Features

| Feature | Description |
|---------|-------------|
| ⚡ **High Performance** | Fast and lightweight execution with zero bloat |
| 🎨 **Modern Aesthetics** | Sleek DevForge dark theme design system |
| 🔒 **Privacy Focused** | All data processed client-side and securely |
| 📦 **One-Click Export** | Download and copy output instantly |`;
    }
  }

  // Quick start
  let quickStart = '';
  if (opts.projectType === 'flutter') {
    quickStart = isFr ? `\n\n## 🚀 Lancement Rapide

\`\`\`bash
git clone https://github.com/DevForge/${projectTitle.toLowerCase().replaceAll(' ', '-')}.git
cd ${projectTitle.toLowerCase().replaceAll(' ', '-')}
flutter pub get
flutter run
\`\`\`` : `\n\n## 🚀 Quick Start

\`\`\`bash
git clone https://github.com/DevForge/${projectTitle.toLowerCase().replaceAll(' ', '-')}.git
cd ${projectTitle.toLowerCase().replaceAll(' ', '-')}
flutter pub get
flutter run
\`\`\``;
  } else {
    quickStart = isFr ? `\n\n## 🚀 Lancement Rapide

\`\`\`bash
git clone https://github.com/DevForge/${projectTitle.toLowerCase().replaceAll(' ', '-')}.git
cd ${projectTitle.toLowerCase().replaceAll(' ', '-')}
npm install
npm run dev
\`\`\`

Ouvrez **http://localhost:3000**` : `\n\n## 🚀 Quick Start

\`\`\`bash
git clone https://github.com/DevForge/${projectTitle.toLowerCase().replaceAll(' ', '-')}.git
cd ${projectTitle.toLowerCase().replaceAll(' ', '-')}
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000)`;
  }

  // Structure
  let structureSection = '';
  if (opts.includeStructure && opts.codeSnippet.trim()) {
    structureSection = `\n\n## 📁 ${isFr ? 'Structure du Projet' : 'Project Structure'}

\`\`\`
${opts.codeSnippet.trim()}
\`\`\``;
  }

  // License
  let licenseSection = isFr
    ? `\n\n## 📄 Licence\n\nMIT — Gratuit et Open Source · **DevForge**`
    : `\n\n## 📄 License\n\nMIT — DevForge · Part of the DevForge open source collection — 20 tools, all domains.`;

  return `${header}${featuresSection}${quickStart}${structureSection}${licenseSection}\n`;
}
