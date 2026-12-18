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
          <h1>Plan your game. Choose assets.<br /><em>Zero code.</em></h1>
          <p>Pick temporary cartoons or upload your own art. Your choices become part of a browser-saved game plan.</p>
        </div>
        <StepProgress current={1} label="Choose assets" nextLabel="Next: written game-making guide" />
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
              <small>Add art to this category</small>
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

          <div className="upload-note"><Info size={15} /> PNG, JPG, WEBP, GIF or SVG · Maximum 5 MB · Saved in this browser when storage allows</div>
        </div>

        <aside className="panel setup-panel asset-plan-panel">
          <div className="panel-header compact">
            <div><h2>Asset plan</h2><p>Your visual reference</p></div>
            <span className="soft-badge">2D PLAN</span>
          </div>

          <div className="asset-plan-intro">
            <Sparkles size={18} />
            <p>These four choices will appear in your written guide. V2 is a planning workbook, not a playable preview.</p>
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
            <span>4 categories</span><span>Asset reference</span><span>No code</span>
          </div>

          <button className="primary-button full-width" onClick={onContinue}>
            Continue to written guide <ArrowRight size={18} />
          </button>
          <p className="panel-footnote">Next, turn your idea into clear rules and a level plan.</p>
        </aside>
      </div>
    </section>
  );
}
