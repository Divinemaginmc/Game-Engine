import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  FlaskConical,
  Image,
  Keyboard,
  Lightbulb,
  ListChecks,
  Map,
  NotebookPen,
  Save,
  Share2,
  Target,
} from 'lucide-react';
import { categoryMeta } from '../data/assets.js';
import { guideSteps } from '../data/guide.js';
import { StepProgress } from './UI.jsx';

const stepIcons = {
  idea: Target,
  assets: Image,
  rules: ListChecks,
  controls: Keyboard,
  level: Map,
  testing: FlaskConical,
  sharing: Share2,
};

const categories = Object.keys(categoryMeta);

export default function InstructionsScreen({ selection, completedSteps, onToggle, onBack }) {
  const [expandedSteps, setExpandedSteps] = useState(() =>
    Object.fromEntries(guideSteps.map((step, index) => [step.id, index === 0])),
  );
  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const allComplete = completedCount === guideSteps.length;
  const allExpanded = guideSteps.every((step) => expandedSteps[step.id]);
  const progress = (completedCount / guideSteps.length) * 100;
  const nextStep = guideSteps.find((step) => !completedSteps[step.id]);

  const openStep = (id) => {
    setExpandedSteps((current) => ({ ...current, [id]: true }));
    window.requestAnimationFrame(() => {
      document.getElementById(`guide-step-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const toggleAll = () => {
    const nextValue = !allExpanded;
    setExpandedSteps(Object.fromEntries(guideSteps.map((step) => [step.id, nextValue])));
  };

  return (
    <section className="screen instructions-screen">
      <div className="screen-heading">
        <div className="heading-copy">
          <div className="eyebrow"><span>02</span> WRITTEN GAME-MAKING GUIDE</div>
          <h1>How to make a game,<br /><em>one step at a time.</em></h1>
          <p>Seven practical lessons turn your idea into a clear plan. Read, mark your progress, and return anytime—your work saves in this browser.</p>
        </div>
        <StepProgress current={2} label="Write your game plan" nextLabel="Progress saves in this browser" />
      </div>

      <div className="instructions-layout">
        <div className="guide-list">
          <div className="guide-toolbar">
            <span><BookOpen size={15} /> 7 lessons · about 40 minutes · no playable preview</span>
            <button onClick={toggleAll}>{allExpanded ? 'Collapse all' : 'Expand all'} <ChevronDown size={14} className={allExpanded ? 'rotated' : ''} /></button>
          </div>

          {guideSteps.map((step) => {
            const Icon = stepIcons[step.id];
            const isComplete = completedSteps[step.id];
            const isExpanded = expandedSteps[step.id];
            const example = step.id === 'assets'
              ? `Hero: ${selection.runner.name} · Collectible: ${selection.collectible.name} · Obstacle: ${selection.obstacle.name} · Background: ${selection.background.name}`
              : step.example;

            return (
              <article
                id={`guide-step-${step.id}`}
                key={step.id}
                className={`guide-card ${isExpanded ? 'is-expanded' : ''} ${isComplete ? 'is-complete' : ''}`}
              >
                <div className="guide-card-header">
                  <button
                    className="guide-expand"
                    onClick={() => setExpandedSteps((current) => ({ ...current, [step.id]: !current[step.id] }))}
                    aria-expanded={isExpanded}
                    aria-controls={`guide-panel-${step.id}`}
                  >
                    <span className="guide-number">{step.number}</span>
                    <span className="guide-step-icon"><Icon size={20} /></span>
                    <span className="guide-heading"><strong>{step.title}</strong><small>{step.summary}</small></span>
                    <span className="guide-duration">{step.duration}</span>
                    <ChevronDown size={17} className={`guide-chevron ${isExpanded ? 'rotated' : ''}`} />
                  </button>
                  <button
                    className="guide-complete"
                    onClick={() => onToggle(step.id)}
                    aria-pressed={isComplete}
                    aria-label={`${isComplete ? 'Mark incomplete' : 'Mark complete'}: ${step.title}`}
                  >
                    <span>{isComplete && <Check size={14} strokeWidth={3} />}</span>
                    <small>{isComplete ? 'Done' : 'Mark done'}</small>
                  </button>
                </div>

                {isExpanded && (
                  <div className="guide-body" id={`guide-panel-${step.id}`} role="region" aria-label={step.title}>
                    {step.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    <ul className="guide-bullets">
                      {step.bullets.map((bullet) => <li key={bullet}><ChevronRight size={14} /><span>{bullet}</span></li>)}
                    </ul>
                    <div className="guide-example">
                      <span>{step.exampleLabel}</span>
                      <p>{example}</p>
                    </div>
                    <div className="guide-tip"><Lightbulb size={17} /><p><strong>Maker tip:</strong> {step.tip}</p></div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <aside className="panel guide-sidebar">
          <div className="blueprint-icon"><NotebookPen size={28} /></div>
          <span className="soft-badge">{allComplete ? 'BLUEPRINT COMPLETE' : 'GAME-MAKING WORKBOOK'}</span>
          <h2>{allComplete ? 'Your plan is complete!' : 'Your game blueprint'}</h2>
          <p>{allComplete ? 'You have a practical plan to use with your preferred game-building tool.' : 'Complete each lesson as you turn your idea into a clear, testable plan.'}</p>

          <div className="ready-progress-copy" aria-live="polite"><span>Guide progress</span><strong>{completedCount} / {guideSteps.length}</strong></div>
          <div className="ready-progress-track"><span style={{ width: `${progress}%` }} /></div>

          <div className="guide-checklist">
            {guideSteps.map((step) => {
              const Icon = stepIcons[step.id];
              return (
                <button key={step.id} className={completedSteps[step.id] ? 'complete' : ''} onClick={() => openStep(step.id)}>
                  <span className="checklist-icon">{completedSteps[step.id] ? <Check size={14} /> : <Icon size={14} />}</span>
                  <span>{step.shortTitle}</span>
                  <ChevronRight size={12} />
                </button>
              );
            })}
          </div>

          <div className="blueprint-assets">
            <h3>Asset references</h3>
            {categories.map((category) => (
              <div key={category}>
                <span><img src={selection[category].src} alt="" /></span>
                <p><small>{categoryMeta[category].label}</small><strong>{selection[category].name}</strong></p>
              </div>
            ))}
          </div>

          <div className="guide-save-note"><Save size={15} /><span>Asset choices and completed lessons save automatically when browser storage is available.</span></div>

          {nextStep ? (
            <button className="primary-button full-width" onClick={() => openStep(nextStep.id)}>
              Open next lesson <ChevronRight size={17} />
            </button>
          ) : (
            <div className="blueprint-complete"><Check size={17} /> Ready for your game-building tool</div>
          )}
          <button className="secondary-button full-width" onClick={onBack}><ArrowLeft size={16} /> Back to asset workshop</button>
          <p className="panel-footnote">V2 is a written planning workbook. It does not export a playable game.</p>
        </aside>
      </div>
    </section>
  );
}
