import { Gamepad2 } from 'lucide-react';

export function Brand({ compact = false }) {
  return (
    <div className={`brand ${compact ? 'brand-compact' : ''}`} aria-label="SnapCraft Engine">
      <span className="brand-mark"><Gamepad2 size={25} strokeWidth={2.4} /></span>
      <span className="brand-copy">
        <strong>SnapCraft</strong>
        <small>ENGINE</small>
      </span>
    </div>
  );
}

export function StepProgress({ current, label }) {
  return (
    <div className="step-progress" aria-label={`Step ${current} of 2: ${label}`}>
      <div className="step-progress-copy">
        <span>STEP {current} OF 2</span>
        <strong>{label}</strong>
      </div>
      <div className="step-progress-track" aria-hidden="true">
        <span className={current >= 1 ? 'active' : ''} />
        <span className={current >= 2 ? 'active' : ''} />
      </div>
      <small>{current === 1 ? 'Next: quick-start guide' : 'Next: playable preview'}</small>
    </div>
  );
}
