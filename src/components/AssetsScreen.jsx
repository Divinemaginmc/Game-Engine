import { useRef, useState } from 'react';
import {
  ArrowRight,
  Box,
  Check,
  Image,
  Info,
  Sparkles,
  Star,
  Upload,
  User,
} from 'lucide-react';
import { categoryMeta } from '../data/assets.js';
import { StepProgress } from './UI.jsx';

const categoryIcons = {
  runner: User,
  collectible: Star,
  obstacle: Box,
  background: Image,
};

const categories = Object.keys(categoryMeta);

export default function AssetsScreen({
  library,
  selection,
  onSelect,
  onUpload,
  onContinue,
}) {
  const [activeCategory, setActiveCategory] = useState('runner');
  const fileInputRef = useRef(null);
  const items = library[activeCategory];
  const selected = selection[activeCategory];
  const ActiveIcon = categoryIcons[activeCategory];

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (file) onUpload(activeCategory, file);
    event.target.value = '';
  };

  return (
    <section className="screen assets-screen">
      <div className="screen-heading">
        <div className="heading-copy">
          <div className="eyebrow"><span>01</span> ASSET WORKSHOP</div>
          <h1>Your game. Your assets.<br /><em>Zero code.</em></h1>
          <p>Pick a temporary cartoon or upload your own art. Every choice appears in your playable runner.</p>
        </div>
        <StepProgress current={1} label="Choose assets" />
      </div>

      <div className="assets-layout">
        <div className="panel library-panel">
          <div className="panel-header">
            <div>
              <h2>Asset library</h2>
              <p>Select one item from each category.</p>
            </div>
            <span className="soft-badge"><Sparkles size={13} /> Temporary art</span>
          </div>

          <div className="category-tabs" role="tablist" aria-label="Asset categories">
            {categories.map((category) => {
              const Icon = categoryIcons[category];
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  className={`category-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                  role="tab"
                  aria-selected={isActive}
                >
                  <Icon size={17} />
                  <span>{categoryMeta[category].label}</span>
                  <span className="tab-check"><Check size={12} /></span>
                </button>
              );
            })}
          </div>

          <div className="library-section-heading">
            <div>
              <h3><ActiveIcon size={17} /> {categoryMeta[activeCategory].label}</h3>
              <p>{categoryMeta[activeCategory].description}</p>
            </div>
            <span>{items.length} choices</span>
          </div>

          <div className="asset-grid" role="tabpanel">
            {items.map((asset) => {
              const isSelected = selected?.id === asset.id;
              return (
                <button
                  key={asset.id}
                  className={`asset-card ${isSelected ? 'selected' : ''} ${activeCategory === 'background' ? 'background-card' : ''}`}
                  onClick={() => onSelect(activeCategory, asset)}
                  aria-pressed={isSelected}
                >
                  <span className="asset-thumbnail">
                    <img src={asset.src} alt="" draggable="false" />
                    {isSelected && <span className="selected-check"><Check size={15} strokeWidth={3} /></span>}
                  </span>
                  <span className="asset-card-copy">
                    <strong>{asset.name}</strong>
                    <small>{asset.custom ? 'Your upload' : 'Cartoon placeholder'}</small>
                  </span>
                </button>
              );
            })}

            <button className="asset-card upload-card" onClick={() => fileInputRef.current?.click()}>
              <span className="upload-icon"><Upload size={25} /></span>
              <strong>Upload your own</strong>
              <small>Replace this category’s art</small>
              <span className="upload-action">Choose image <ArrowRight size={14} /></span>
            </button>
            <input
              ref={fileInputRef}
              className="visually-hidden"
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
              onChange={handleFile}
              tabIndex={-1}
              aria-label={`Upload ${categoryMeta[activeCategory].label} image`}
            />
          </div>

          <div className="upload-note"><Info size={15} /> PNG, JPG, WEBP, GIF or SVG · Maximum 5 MB · Stored for this session only</div>
        </div>

        <aside className="panel setup-panel">
          <div className="panel-header compact">
            <div><h2>Live setup</h2><p>Your game at a glance</p></div>
            <span className="live-badge"><span /> 2D</span>
          </div>

          <div className="mini-game" aria-label="Preview of selected game assets">
            <img className="mini-background" src={selection.background.src} alt="" />
            <div className="mini-road"><span /><span /></div>
            <img className="mini-obstacle" src={selection.obstacle.src} alt="" />
            <img className="mini-collectible" src={selection.collectible.src} alt="" />
            <img className="mini-runner" src={selection.runner.src} alt="" />
            <span className="preview-label">LIVE PREVIEW</span>
          </div>

          <div className="selection-list">
            {categories.map((category) => {
              const Icon = categoryIcons[category];
              const asset = selection[category];
              return (
                <button key={category} className="selection-row" onClick={() => setActiveCategory(category)}>
                  <span className="selection-thumb"><img src={asset.src} alt="" /></span>
                  <span><small>{categoryMeta[category].label}</small><strong>{asset.name}</strong></span>
                  <Icon size={15} />
                </button>
              );
            })}
          </div>

          <div className="game-specs">
            <span>3 lanes</span><span>Endless</span><span>Keys + touch</span>
          </div>

          <button className="primary-button full-width" onClick={onContinue}>
            Continue to instructions <ArrowRight size={18} />
          </button>
          <p className="panel-footnote">No coding, accounts, or downloads needed.</p>
        </aside>
      </div>
    </section>
  );
}
