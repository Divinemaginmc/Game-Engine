import { categoryMeta } from './assets.js';
import { createInitialProgress, guideSteps } from './guide.js';

export const STORAGE_KEY = 'snapcraft-engine-v2-project';
const categories = Object.keys(categoryMeta);

const isValidAsset = (asset) =>
  asset &&
  typeof asset.id === 'string' &&
  typeof asset.name === 'string' &&
  typeof asset.src === 'string' &&
  asset.src.startsWith('data:image/');

export function loadStoredProject() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.version !== 2) return null;

    const validLibrary = categories.every((category) =>
      Array.isArray(parsed.library?.[category]) &&
      parsed.library[category].length > 0 &&
      parsed.library[category].every(isValidAsset),
    );
    const validSelection = categories.every((category) => isValidAsset(parsed.selection?.[category]));
    if (!validLibrary || !validSelection) return null;

    const progress = createInitialProgress();
    guideSteps.forEach((step) => {
      if (typeof parsed.progress?.[step.id] === 'boolean') {
        progress[step.id] = parsed.progress[step.id];
      }
    });

    return {
      library: parsed.library,
      selection: parsed.selection,
      progress,
    };
  } catch {
    return null;
  }
}

export function saveStoredProject({ library, selection, progress }) {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: 2,
      library,
      selection,
      progress,
    }));
    return true;
  } catch {
    return false;
  }
}

export function clearStoredProject() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // The in-memory reset still works when browser storage is unavailable.
  }
}
