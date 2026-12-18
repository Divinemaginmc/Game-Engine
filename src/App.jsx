import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronRight,
  Gamepad2,
  Info,
  Lock,
  Package,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import AssetsScreen from './components/AssetsScreen.jsx';
import InstructionsScreen from './components/InstructionsScreen.jsx';
import RunnerGame from './components/RunnerGame.jsx';
import { Brand } from './components/UI.jsx';
import { createDefaultLibrary, createDefaultSelection } from './data/assets.js';

const initialChecked = { runner: false, controls: false, goal: false };
const allowedImageTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml'];

export default function App() {
  const [library, setLibrary] = useState(createDefaultLibrary);
  const [selection, setSelection] = useState(createDefaultSelection);
  const [step, setStep] = useState('assets');
  const [checked, setChecked] = useState(initialChecked);
  const [toast, setToast] = useState(null);
  const [bestScore, setBestScore] = useState(0);
  const guideComplete = Object.values(checked).every(Boolean);
  const selectedAssets = useMemo(() => ({ ...selection }), [selection]);

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(null), 3800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const navigate = (nextStep) => {
    if (nextStep === 'play' && !guideComplete) {
      notify('Complete all three guide cards to unlock the playable preview.', 'info');
      return;
    }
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
      notify(`${asset.name} is now your selected artwork.`);
    };
    reader.onerror = () => notify('We could not read that image. Please try another file.', 'error');
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    const confirmed = window.confirm('Reset SnapCraft Engine? This removes uploaded artwork and clears the guide and session high score.');
    if (!confirmed) return;
    setLibrary(createDefaultLibrary());
    setSelection(createDefaultSelection());
    setChecked(initialChecked);
    setBestScore(0);
    setStep('assets');
    notify('Project reset. Fresh placeholders are ready.', 'info');
  };

  const handleGameOver = useCallback((score) => {
    setBestScore((current) => Math.max(current, score));
  }, []);

  const navItems = [
    { id: 'assets', label: 'Assets', caption: 'Choose your art', icon: Package, number: '01' },
    { id: 'instructions', label: 'Instructions', caption: 'Learn the basics', icon: BookOpen, number: '02' },
    { id: 'play', label: 'Play preview', caption: 'Test your game', icon: Gamepad2, number: '03', locked: !guideComplete },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Brand />
        <div className="sidebar-section-label">BUILD WORKSPACE</div>
        <nav className="main-nav" aria-label="Game building steps">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = step === item.id;
            return (
              <button
                key={item.id}
                className={`nav-item ${active ? 'active' : ''} ${item.locked ? 'locked' : ''}`}
                onClick={() => navigate(item.id)}
                aria-current={active ? 'step' : undefined}
                aria-disabled={item.locked}
              >
                <span className="nav-item-icon"><Icon size={19} /></span>
                <span className="nav-item-copy"><strong>{item.label}</strong><small>{item.caption}</small></span>
                {item.locked ? <Lock className="nav-lock" size={14} /> : <span className="nav-number">{item.number}</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-spacer" />
        <div className="maker-card">
          <span className="maker-icon"><Sparkles size={19} /></span>
          <strong>Made for makers</strong>
          <p>Pick. Learn. Play.<br />That’s the whole workflow.</p>
          <span className="maker-tag">NO CODE REQUIRED</span>
        </div>
        <button className="reset-button" onClick={handleReset}><RotateCcw size={14} /> Reset project</button>
        <div className="sidebar-version">SNAPCRAFT ENGINE <span>v0.1</span></div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div className="mobile-brand"><Brand compact /></div>
          <div className="project-crumb">
            <span>Workspace</span><ChevronRight size={14} /><strong>Subway runner</strong><span className="prototype-badge">PROTOTYPE</span>
          </div>
          <div className="topbar-actions">
            <span className="session-badge"><span /> Session only</span>
            <button className="guide-button" onClick={() => navigate('instructions')}><BookOpen size={16} /> Quick guide</button>
          </div>
        </header>

        <main className={`main-content ${step === 'play' ? 'play-content' : ''}`}>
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
              checked={checked}
              onToggle={(id) => setChecked((current) => ({ ...current, [id]: !current[id] }))}
              onBack={() => navigate('assets')}
              onLaunch={() => navigate('play')}
            />
          )}
          {step === 'play' && guideComplete && (
            <RunnerGame
              assets={selectedAssets}
              bestScore={bestScore}
              onGameOver={handleGameOver}
              onExit={() => navigate('instructions')}
            />
          )}
        </main>

        <footer className="app-footer"><span>SnapCraft Engine · Codeless 2D prototyping</span><span>Pick <b>→</b> Learn <b>→</b> Play</span></footer>
      </div>

      <nav className="mobile-nav" aria-label="Mobile game building steps">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.id} className={step === item.id ? 'active' : ''} onClick={() => navigate(item.id)} aria-disabled={item.locked}>
              <span><Icon size={20} />{item.locked && <Lock className="mobile-lock" size={10} />}</span>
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
