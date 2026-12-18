import {
  ArrowLeft,
  ArrowRight,
  Check,
  Gamepad2,
  Keyboard,
  Play,
  Smartphone,
  Sparkles,
  Star,
  Trophy,
  User,
} from 'lucide-react';
import { StepProgress } from './UI.jsx';

const instructionItems = [
  { id: 'runner', icon: User, number: '01', title: 'Meet your runner' },
  { id: 'controls', icon: Keyboard, number: '02', title: 'Learn the controls' },
  { id: 'goal', icon: Trophy, number: '03', title: 'Chase a high score' },
];

export default function InstructionsScreen({
  selection,
  checked,
  onToggle,
  onBack,
  onLaunch,
}) {
  const completedCount = Object.values(checked).filter(Boolean).length;
  const allComplete = completedCount === instructionItems.length;
  const progress = (completedCount / instructionItems.length) * 100;

  return (
    <section className="screen instructions-screen">
      <div className="screen-heading">
        <div className="heading-copy">
          <div className="eyebrow"><span>02</span> QUICK-START GUIDE</div>
          <h1>Three small steps.<br /><em>One playable game.</em></h1>
          <p>Read each card and mark it as understood. Your playable preview unlocks when all three are complete.</p>
        </div>
        <StepProgress current={2} label="Follow the guide" />
      </div>

      <div className="instructions-layout">
        <div className="instruction-list">
          <button
            className={`instruction-card ${checked.runner ? 'is-complete' : ''}`}
            onClick={() => onToggle('runner')}
            aria-pressed={checked.runner}
          >
            <span className="instruction-topline">
              <span className="instruction-number">{instructionItems[0].number}</span>
              <span className="instruction-icon"><User size={21} /></span>
              <span className="instruction-check">{checked.runner && <Check size={17} strokeWidth={3} />}</span>
            </span>
            <span className="instruction-body">
              <strong>Meet your runner</strong>
              <span><b>{selection.runner.name}</b> runs forward automatically. You only decide where to go—no code required.</span>
              <span className="instruction-tag"><Sparkles size={13} /> Hero selected: {selection.runner.name}</span>
            </span>
            <span className="mark-label">{checked.runner ? 'Understood' : 'Tap when understood'} <Check size={14} /></span>
          </button>

          <button
            className={`instruction-card ${checked.controls ? 'is-complete' : ''}`}
            onClick={() => onToggle('controls')}
            aria-pressed={checked.controls}
          >
            <span className="instruction-topline">
              <span className="instruction-number">02</span>
              <span className="instruction-icon"><Keyboard size={21} /></span>
              <span className="instruction-check">{checked.controls && <Check size={17} strokeWidth={3} />}</span>
            </span>
            <span className="instruction-body">
              <strong>Learn the controls</strong>
              <span>Switch lanes and jump at the right moment. On touch screens, swipe or use the on-screen buttons.</span>
              <span className="control-guide">
                <span><span className="key-group"><kbd>←</kbd><kbd>→</kbd></span><small>or A / D to switch lanes</small></span>
                <span><span className="key-group"><kbd>↑</kbd><kbd>Space</kbd></span><small>or W to jump</small></span>
              </span>
              <span className="instruction-tag"><Smartphone size={13} /> Swipe left, right, or up on the game</span>
            </span>
            <span className="mark-label">{checked.controls ? 'Understood' : 'Tap when understood'} <Check size={14} /></span>
          </button>

          <button
            className={`instruction-card ${checked.goal ? 'is-complete' : ''}`}
            onClick={() => onToggle('goal')}
            aria-pressed={checked.goal}
          >
            <span className="instruction-topline">
              <span className="instruction-number">03</span>
              <span className="instruction-icon"><Trophy size={21} /></span>
              <span className="instruction-check">{checked.goal && <Check size={17} strokeWidth={3} />}</span>
            </span>
            <span className="instruction-body">
              <strong>Chase a high score</strong>
              <span>Collect <b>{selection.collectible.name}</b> items for +100 points. Dodge {selection.obstacle.name.toLowerCase()}s—the run gets faster as your score grows.</span>
              <span className="score-example"><Star size={16} /> <b>+100</b> per collectible <span>·</span> One collision ends the run</span>
            </span>
            <span className="mark-label">{checked.goal ? 'Understood' : 'Tap when understood'} <Check size={14} /></span>
          </button>
        </div>

        <aside className="panel ready-panel">
          <div className="ready-icon"><Gamepad2 size={30} /></div>
          <span className="soft-badge">READY CHECK</span>
          <h2>{allComplete ? 'Your game is ready!' : 'Almost game time'}</h2>
          <p>{allComplete ? 'Everything is set. Launch your endless runner and chase a new high score.' : 'Complete all three guide cards to unlock the playable preview.'}</p>

          <div className="ready-progress-copy"><span>Guide progress</span><strong>{completedCount} / 3</strong></div>
          <div className="ready-progress-track"><span style={{ width: `${progress}%` }} /></div>

          <div className="ready-checklist">
            {instructionItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className={checked[item.id] ? 'complete' : ''}>
                  <span className="checklist-icon">{checked[item.id] ? <Check size={15} /> : <Icon size={15} />}</span>
                  <span>{item.title}</span>
                  <small>{checked[item.id] ? 'Done' : 'Pending'}</small>
                </div>
              );
            })}
          </div>

          <div className="ready-runner">
            <img src={selection.runner.src} alt="" />
            <span><small>NOW PLAYING AS</small><strong>{selection.runner.name}</strong></span>
            <span className="live-badge"><span /> READY</span>
          </div>

          <button className="primary-button full-width" disabled={!allComplete} onClick={onLaunch}>
            <Play size={17} fill="currentColor" /> Open playable preview <ArrowRight size={18} />
          </button>
          <button className="secondary-button full-width" onClick={onBack}><ArrowLeft size={16} /> Back to assets</button>
          <p className="panel-footnote">Tip: press P or Escape to pause during a run.</p>
        </aside>
      </div>
    </section>
  );
}
