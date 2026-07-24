'use client';

import React, { useState, useEffect } from 'react';
import { marked } from 'marked';
import { Navbar } from '@/components/Navbar';
import { ApiKeyModal } from '@/components/ApiKeyModal';
import { ProjectOptions, generateFallbackReadme } from '@/lib/generator';
import { generateReadmeWithGemini } from '@/lib/gemini';

export default function Home() {
  const [apiKey, setApiKey] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [viewMode, setViewMode] = useState<'split' | 'edit' | 'preview'>('split');
  const [renderedHtml, setRenderedHtml] = useState<string>('');

  const [options, setOptions] = useState<ProjectOptions>({
    title: 'ai-readme',
    description: 'An AI-powered README generator web app built with Next.js 14 and Gemini API.',
    projectType: 'nextjs',
    language: 'en',
    tone: 'developer',
    includeBadges: true,
    includeStructure: true,
    includeFeatures: true,
    codeSnippet: `ai-readme/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Navbar.tsx
│   └── ApiKeyModal.tsx
└── lib/
    ├── gemini.ts
    └── generator.ts`,
    projectNumber: 7,
  });

  const [markdownContent, setMarkdownContent] = useState<string>('');

  // Load API Key & Initial Render
  useEffect(() => {
    const savedKey = localStorage.getItem('devforge_gemini_key');
    if (savedKey) setApiKey(savedKey);

    const initial = generateFallbackReadme(options);
    setMarkdownContent(initial);
  }, []);

  // Re-render HTML when markdownContent changes
  useEffect(() => {
    try {
      const parsed = marked.parse(markdownContent);
      if (typeof parsed === 'string') {
        setRenderedHtml(parsed);
      } else {
        parsed.then((res) => setRenderedHtml(res));
      }
    } catch (_) {
      setRenderedHtml(`<pre>${markdownContent}</pre>`);
    }
  }, [markdownContent]);

  const handleSaveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('devforge_gemini_key', key);
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await generateReadmeWithGemini(options, apiKey);
      setMarkdownContent(String(result));
    } catch (e) {
      console.error(e);
      setMarkdownContent(generateFallbackReadme(options));
    } finally {
      setIsGenerating(false);
    }
  };

  const applyPreset = (preset: 'nextjs' | 'flutter' | 'python' | 'cli') => {
    if (preset === 'flutter') {
      setOptions((prev) => ({
        ...prev,
        title: 'docker-manager',
        description: 'A modern Flutter Desktop & Web GUI dashboard for Docker containers.',
        projectType: 'flutter',
        codeSnippet: `docker-manager/
├── lib/
│   ├── main.dart
│   ├── models/
│   ├── services/
│   └── views/
└── pubspec.yaml`,
      }));
    } else if (preset === 'python') {
      setOptions((prev) => ({
        ...prev,
        title: 'server-monitor',
        description: 'Real-time CPU, Memory, and Disk monitoring dashboard built with FastAPI.',
        projectType: 'python',
        codeSnippet: `server-monitor/
├── main.py
├── app/
│   ├── api/
│   └── models/
└── requirements.txt`,
      }));
    } else if (preset === 'cli') {
      setOptions((prev) => ({
        ...prev,
        title: 'dev-cli',
        description: 'Essential developer terminal utilities (Base64, JWT, UUID, Hash, JSON).',
        projectType: 'cli',
        codeSnippet: `dev-cli/
├── bin/dev_cli.dart
├── lib/
│   └── src/commands/
└── pubspec.yaml`,
      }));
    } else {
      setOptions((prev) => ({
        ...prev,
        title: 'ai-readme',
        description: 'AI-powered README generator web app built with Next.js 14 & Gemini.',
        projectType: 'nextjs',
        codeSnippet: `ai-readme/
├── app/
├── components/
└── lib/`,
      }));
    }
  };

  const downloadFile = (filename: string, text: string) => {
    const element = document.createElement('a');
    const file = new Blob([text], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div style={styles.container}>
      <Navbar apiKey={apiKey} onOpenKeyModal={() => setIsModalOpen(true)} />

      <ApiKeyModal
        isOpen={isModalOpen}
        apiKey={apiKey}
        onSave={handleSaveApiKey}
        onClose={() => setIsModalOpen(false)}
      />

      <main style={styles.main}>
        {/* Left Form Column */}
        <div style={styles.formCol}>
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>⚙️ Project Specs & Presets</h2>

            {/* Presets */}
            <div style={styles.presetsRow}>
              <span style={styles.fieldLabel}>Presets:</span>
              <button style={styles.presetBtn} onClick={() => applyPreset('nextjs')}>Next.js</button>
              <button style={styles.presetBtn} onClick={() => applyPreset('flutter')}>Flutter</button>
              <button style={styles.presetBtn} onClick={() => applyPreset('python')}>Python</button>
              <button style={styles.presetBtn} onClick={() => applyPreset('cli')}>Dart CLI</button>
            </div>

            {/* Form inputs */}
            <div style={styles.fieldGroup}>
              <label style={styles.fieldLabel}>Project Title</label>
              <input
                type="text"
                style={styles.input}
                value={options.title}
                onChange={(e) => setOptions({ ...options, title: e.target.value })}
              />
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.fieldLabel}>Project Description / Elevator Pitch</label>
              <textarea
                rows={2}
                style={styles.textarea}
                value={options.description}
                onChange={(e) => setOptions({ ...options, description: e.target.value })}
              />
            </div>

            <div style={styles.rowTwo}>
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>Language</label>
                <select
                  style={styles.select}
                  value={options.language}
                  onChange={(e) => setOptions({ ...options, language: e.target.value as any })}
                >
                  <option value="en">English (README.md)</option>
                  <option value="fr">Français (README.fr.md)</option>
                  <option value="es">Español (README.es.md)</option>
                </select>
              </div>

              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>Tone / Style</label>
                <select
                  style={styles.select}
                  value={options.tone}
                  onChange={(e) => setOptions({ ...options, tone: e.target.value as any })}
                >
                  <option value="developer">Developer-focused</option>
                  <option value="professional">Enterprise Professional</option>
                  <option value="concise">Concise & Minimal</option>
                </select>
              </div>
            </div>

            {/* Checkboxes */}
            <div style={styles.checkboxRow}>
              <label style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={options.includeBadges}
                  onChange={(e) => setOptions({ ...options, includeBadges: e.target.checked })}
                />
                Include Shields.io Badges
              </label>

              <label style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={options.includeFeatures}
                  onChange={(e) => setOptions({ ...options, includeFeatures: e.target.checked })}
                />
                Include Features Table
              </label>

              <label style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={options.includeStructure}
                  onChange={(e) => setOptions({ ...options, includeStructure: e.target.checked })}
                />
                Include File Tree
              </label>
            </div>

            {/* Code / Structure Input */}
            <div style={styles.fieldGroup}>
              <label style={styles.fieldLabel}>Code Context / File Structure</label>
              <textarea
                rows={5}
                style={{ ...styles.textarea, fontFamily: 'monospace', fontSize: '12px' }}
                value={options.codeSnippet}
                onChange={(e) => setOptions({ ...options, codeSnippet: e.target.value })}
                placeholder="Paste directory tree or main code snippets..."
              />
            </div>

            {/* Generate Action Button */}
            <button
              style={{
                ...styles.generateBtn,
                opacity: isGenerating ? 0.7 : 1,
              }}
              disabled={isGenerating}
              onClick={handleGenerate}
            >
              {isGenerating ? '⏳ Generating README with Gemini...' : '✨ Generate README with AI'}
            </button>
          </div>
        </div>

        {/* Right Output Column */}
        <div style={styles.outputCol}>
          <div style={styles.cardHeader}>
            <div style={styles.tabs}>
              <button
                style={{
                  ...styles.tabBtn,
                  ...(viewMode === 'split' ? styles.tabActive : {}),
                }}
                onClick={() => setViewMode('split')}
              >
                ⊞ Split
              </button>
              <button
                style={{
                  ...styles.tabBtn,
                  ...(viewMode === 'edit' ? styles.tabActive : {}),
                }}
                onClick={() => setViewMode('edit')}
              >
                ✏ Edit Raw
              </button>
              <button
                style={{
                  ...styles.tabBtn,
                  ...(viewMode === 'preview' ? styles.tabActive : {}),
                }}
                onClick={() => setViewMode('preview')}
              >
                👁 Preview
              </button>
            </div>

            <div style={styles.exportRow}>
              <button
                style={styles.exportBtn}
                onClick={() => downloadFile('README.md', markdownContent)}
              >
                ⬇ README.md
              </button>
              <button
                style={styles.exportBtn}
                onClick={() => downloadFile('README.fr.md', generateFallbackReadme({ ...options, language: 'fr' }))}
              >
                ⬇ README.fr.md
              </button>
            </div>
          </div>

          <div style={styles.outputBody}>
            {(viewMode === 'split' || viewMode === 'edit') && (
              <div style={{ ...styles.pane, flex: viewMode === 'split' ? 1 : 1 }}>
                <textarea
                  style={styles.editorArea}
                  value={markdownContent}
                  onChange={(e) => setMarkdownContent(e.target.value)}
                />
              </div>
            )}

            {(viewMode === 'split' || viewMode === 'preview') && (
              <div
                style={{ ...styles.pane, flex: viewMode === 'split' ? 1 : 1 }}
                className="markdown-body"
              >
                <div
                  style={styles.previewArea}
                  dangerouslySetInnerHTML={{ __html: renderedHtml }}
                />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  main: {
    display: 'flex',
    flex: 1,
    padding: '20px',
    gap: '20px',
    height: 'calc(100vh - 65px)',
  },
  formCol: {
    width: '420px',
    display: 'flex',
    flexDirection: 'column',
  },
  outputCol: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    borderRadius: '10px',
    overflow: 'hidden',
  },
  card: {
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    borderRadius: '10px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    overflowY: 'auto',
  },
  cardTitle: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: 'var(--text-primary)',
  },
  presetsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  presetBtn: {
    padding: '4px 10px',
    fontSize: '11px',
    fontWeight: 'bold',
    backgroundColor: 'var(--bg-dark)',
    border: '1px solid var(--border-color)',
    color: 'var(--accent-blue)',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  fieldLabel: {
    fontSize: '12px',
    fontWeight: 'bold',
    color: 'var(--text-muted)',
  },
  input: {
    padding: '8px 12px',
    backgroundColor: 'var(--bg-dark)',
    border: '1px solid var(--border-color)',
    borderRadius: '6px',
    color: 'var(--text-primary)',
  },
  textarea: {
    padding: '8px 12px',
    backgroundColor: 'var(--bg-dark)',
    border: '1px solid var(--border-color)',
    borderRadius: '6px',
    color: 'var(--text-primary)',
    resize: 'vertical',
  },
  rowTwo: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
  },
  select: {
    padding: '8px 10px',
    backgroundColor: 'var(--bg-dark)',
    border: '1px solid var(--border-color)',
    borderRadius: '6px',
    color: 'var(--text-primary)',
  },
  checkboxRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '12px',
    color: 'var(--text-primary)',
    cursor: 'pointer',
  },
  generateBtn: {
    padding: '12px',
    backgroundColor: 'var(--accent-green)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    fontWeight: 'bold',
    fontSize: '14px',
    cursor: 'pointer',
    marginTop: '6px',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 16px',
    borderBottom: '1px solid var(--border-color)',
    backgroundColor: 'var(--bg-dark)',
  },
  tabs: {
    display: 'flex',
    gap: '6px',
  },
  tabBtn: {
    padding: '6px 12px',
    fontSize: '12px',
    backgroundColor: 'transparent',
    border: '1px solid var(--border-color)',
    color: 'var(--text-muted)',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  tabActive: {
    backgroundColor: 'var(--accent-blue)',
    color: '#ffffff',
    borderColor: 'var(--accent-blue)',
    fontWeight: 'bold',
  },
  exportRow: {
    display: 'flex',
    gap: '8px',
  },
  exportBtn: {
    padding: '6px 12px',
    fontSize: '12px',
    fontWeight: 'bold',
    backgroundColor: 'var(--bg-card)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border-color)',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  outputBody: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
  },
  pane: {
    height: '100%',
    overflow: 'auto',
    borderRight: '1px solid var(--border-color)',
  },
  editorArea: {
    width: '100%',
    height: '100%',
    backgroundColor: 'var(--bg-card)',
    color: 'var(--text-primary)',
    border: 'none',
    padding: '16px',
    fontFamily: 'monospace',
    fontSize: '13px',
    lineHeight: '1.6',
    resize: 'none',
    outline: 'none',
  },
  previewArea: {
    padding: '24px',
    color: 'var(--text-primary)',
    fontSize: '14px',
    lineHeight: '1.6',
  },
};
