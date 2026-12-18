import { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronRight,
  Info,
  Package,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import AssetsScreen from './components/AssetsScreen.jsx';
import InstructionsScreen from './components/InstructionsScreen.jsx';
import { Brand } from './components/UI.jsx';
import { createDefaultLibrary, createDefaultSelection } from './data/assets.js';
import { createInitialProgress } from './data/guide.js';
import { clearStoredProject, loadStoredProject, saveStoredProject } from './data/storage.js';

const allowedImageTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml'];

export default function App() {
  const [initialProject] = useState(loadStoredProject);
  const [library, setLibrary] = useState(() => initialProject?.library ?? createDefaultLibrary());
  const [selection, setSelection] = useState(() => initialProject?.selection ?? createDefaultSelection());
  const [completedSteps, setCompletedSteps] = useState(() => initialProject?.progress ?? createInitialProgress());
  const [step, setStep] = useState('assets');
  const [toast, setToast] = useState(null);
  const [saveStatus, setSaveStatus] = useState('saved');

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(null), 3800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    const saved = saveStoredProject({ library, selection, progress: completedSteps });
    setSaveStatus(saved ? 'saved' : 'error');
  }, [library, selection, completedSteps]);

  const navigate = (nextStep) => {
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelect = (category, asset) => {
    setSelection((current) => ({ ...current, [category]: asset }));
  };

  const handleUpload = (category, file) => {
    if (!allowedImageTypes.includes(file.type)) {
      notify('Please choose a PNG, JPG, WEBP, GIF, or SVG image.', 'error');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      notify('That image is over 5 MB. Please choose a smaller file.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const cleanName = file.name
        .replace(/\.[^/.]+$/, '')
        .replace(/[-_]+/g, ' ')
        .trim()
        .slice(0, 42);
      const asset = {
        id: `custom-${category}-${Date.now()}`,
        name: cleanName || 'My artwork',
        src: reader.result,
        custom: true,
      };
      setLibrary((current) => ({
        ...current,
        [category]: [asset, ...current[category]],
      }));
      setSelection((current) => ({ ...current, [category]: asset }));
      notify(`${asset.name} is now part of your saved asset plan.`);
    };
    reader.onerror = () => notify('We could not read that image. Please try another file.', 'error');
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    const confirmed = window.confirm('Reset SnapCraft Engine? This removes saved artwork and clears all guide progress from this browser.');
    if (!confirmed) return;
    clearStoredProject();
    setLibrary(createDefaultLibrary());
    setSelection(createDefaultSelection());
    setCompletedSteps(createInitialProgress());
    setStep('assets');
    notify('Project reset. Fresh placeholders and a new guide are ready.', 'info');
  };

  const navItems = [
    { id: 'assets', label: 'Assets', caption: 'Choose your art', icon: Package, number: '01' },
    { id: 'instructions', label: 'Instructions', caption: 'Write your game plan', icon: BookOpen, number: '02' },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Brand />
        <div className="sidebar-section-label">PLANNING WORKSPACE</div>
        <nav className="main-nav" aria-label="Game planning steps">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = step === item.id;
            return (
              <button
                key={item.id}
                className={`nav-item ${active ? 'active' : ''}`}
                onClick={() => navigate(item.id)}
                aria-current={active ? 'step' : undefined}
              >
                <span className="nav-item-icon"><Icon size={19} /></span>
                <span className="nav-item-copy"><strong>{item.label}</strong><small>{item.caption}</small></span>
                <span className="nav-number">{item.number}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-spacer" />
        <div className="maker-card">
          <span className="maker-icon"><Sparkles size={19} /></span>
          <strong>Made for makers</strong>
          <p>Pick. Plan. Create.<br />One small step at a time.</p>
          <span className="maker-tag">NO CODE REQUIRED</span>
        </div>
        <button className="reset-button" onClick={handleReset}><RotateCcw size={14} /> Reset project</button>
        <div className="sidebar-version">SNAPCRAFT ENGINE <span>v0.2</span></div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div className="mobile-brand"><Brand compact /></div>
          <div className="project-crumb">
            <span>Workspace</span><ChevronRight size={14} /><strong>My game plan</strong><span className="prototype-badge">V2 WORKBOOK</span>
          </div>
          <div className="topbar-actions">
            <span
              className={`session-badge save-status ${saveStatus === 'error' ? 'save-error' : ''}`}
              role="status"
              title={saveStatus === 'saved' ? 'Asset choices and guide progress are saved in this browser.' : 'Browser storage is full or unavailable. Recent changes may not survive a refresh.'}
            >
              <span /> {saveStatus === 'saved' ? 'Saved in browser' : 'Session only'}
            </span>
            <button className="guide-button" onClick={() => navigate('instructions')}><BookOpen size={16} /> Written guide</button>
          </div>
        </header>

        <main className="main-content">
          {step === 'assets' && (
            <AssetsScreen
              library={library}
              selection={selection}
              onSelect={handleSelect}
              onUpload={handleUpload}
              onContinue={() => navigate('instructions')}
            />
          )}
          {step === 'instructions' && (
            <InstructionsScreen
              selection={selection}
              completedSteps={completedSteps}
              onToggle={(id) => setCompletedSteps((current) => ({ ...current, [id]: !current[id] }))}
              onBack={() => navigate('assets')}
            />
          )}
        </main>

        <footer className="app-footer"><span>SnapCraft Engine · No-code game planning</span><span>Choose <b>→</b> Learn <b>→</b> Create</span></footer>
      </div>

      <nav className="mobile-nav" aria-label="Mobile game planning steps">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.id} className={step === item.id ? 'active' : ''} onClick={() => navigate(item.id)}>
              <span><Icon size={20} /></span>
              <small>{item.label}</small>
            </button>
          );
        })}
      </nav>

      {toast && (
        <div className={`toast ${toast.type}`} role="status" key={toast.id}>
          <span className="toast-icon">{toast.type === 'success' ? <Check size={17} /> : <Info size={17} />}</span>
          <p>{toast.message}</p>
          <button onClick={() => setToast(null)} aria-label="Dismiss notification"><X size={16} /></button>
        </div>
      )}
    </div>
  );
}
