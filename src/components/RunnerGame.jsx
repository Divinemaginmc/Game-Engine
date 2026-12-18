import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  Star,
  Trophy,
} from 'lucide-react';

const WIDTH = 960;
const HEIGHT = 600;
const HORIZON = 170;
const PLAYER_Z = 0.18;
const JUMP_DURATION = 0.78;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const randomItem = (items) => items[Math.floor(Math.random() * items.length)];

class RunnerEngine {
  constructor(canvas, assets, callbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.assets = assets;
    this.callbacks = callbacks;
    this.images = {};
    this.mode = 'ready';
    this.destroyed = false;
    this.lastTime = performance.now();
    this.updateTimer = 0;
    this.loadImages();
    this.reset();
    this.frame = this.frame.bind(this);
    this.raf = requestAnimationFrame(this.frame);
  }

  loadImages() {
    Object.entries(this.assets).forEach(([key, asset]) => {
      const image = new Image();
      image.onload = () => {
        if (!this.destroyed) this.images[key] = image;
      };
      image.src = asset.src;
    });
  }

  reset() {
    this.score = 0;
    this.collected = 0;
    this.elapsed = 0;
    this.speed = 0.18;
    this.lane = 1;
    this.visualLane = 1;
    this.jumpTime = 0;
    this.objects = [];
    this.particles = [];
    this.spawnTimer = 0.9;
    this.trackOffset = 0;
    this.objectId = 0;
    this.spawnRow(0.72);
    this.spawnRow(1.04);
    this.emitUpdate();
  }

  start() {
    this.reset();
    this.mode = 'running';
    this.lastTime = performance.now();
    this.emitMode();
  }

  pause() {
    if (this.mode !== 'running') return;
    this.mode = 'paused';
    this.emitMode();
  }

  resume() {
    if (this.mode !== 'paused') return;
    this.mode = 'running';
    this.lastTime = performance.now();
    this.emitMode();
  }

  togglePause() {
    if (this.mode === 'running') this.pause();
    else if (this.mode === 'paused') this.resume();
  }

  move(direction) {
    if (this.mode !== 'running') return;
    this.lane = clamp(this.lane + direction, 0, 2);
  }

  jump() {
    if (this.mode !== 'running' || this.jumpTime > 0) return;
    this.jumpTime = JUMP_DURATION;
  }

  destroy() {
    this.destroyed = true;
    cancelAnimationFrame(this.raf);
  }

  emitUpdate() {
    if (this.destroyed) return;
    this.callbacks.onUpdate({
      score: Math.floor(this.score),
      collected: this.collected,
      speed: this.speed / 0.18,
    });
  }

  emitMode() {
    if (this.destroyed) return;
    this.callbacks.onMode(this.mode, {
      score: Math.floor(this.score),
      collected: this.collected,
    });
  }

  spawnRow(z = 1.04) {
    const lanes = [0, 1, 2];
    const difficulty = clamp(this.score / 2400, 0, 1);
    const shuffled = [...lanes].sort(() => Math.random() - 0.5);
    const twoObstacles = this.score > 500 && Math.random() < 0.18 + difficulty * 0.25;
    const blocked = twoObstacles ? shuffled.slice(0, 2) : [randomItem(lanes)];

    blocked.forEach((lane) => {
      this.objects.push({
        id: ++this.objectId,
        type: 'obstacle',
        lane,
        z,
        resolved: false,
      });
    });

    const safeLanes = lanes.filter((lane) => !blocked.includes(lane));
    if (safeLanes.length && Math.random() < 0.92) {
      const lane = randomItem(safeLanes);
      const count = Math.random() < 0.32 ? 3 : 1;
      for (let index = 0; index < count; index += 1) {
        this.objects.push({
          id: ++this.objectId,
          type: 'collectible',
          lane,
          z: z + index * 0.075,
          resolved: false,
        });
      }
    }
  }

  getJumpOffset() {
    if (this.jumpTime <= 0) return 0;
    const progress = 1 - this.jumpTime / JUMP_DURATION;
    return Math.sin(progress * Math.PI) * 128;
  }

  collect(object) {
    object.remove = true;
    this.collected += 1;
    this.score += 100;
    const point = this.project(object.lane, PLAYER_Z);
    for (let index = 0; index < 12; index += 1) {
      this.particles.push({
        x: point.x,
        y: point.y - 65,
        vx: (Math.random() - 0.5) * 190,
        vy: -40 - Math.random() * 150,
        life: 0.65 + Math.random() * 0.35,
        color: index % 2 ? '#67e8f9' : '#fbbf24',
      });
    }
    this.emitUpdate();
  }

  gameOver() {
    if (this.mode !== 'running') return;
    this.mode = 'over';
    this.emitUpdate();
    this.emitMode();
    this.callbacks.onGameOver(Math.floor(this.score));
  }

  update(dt) {
    this.elapsed += dt;
    this.speed = Math.min(0.43, 0.18 + this.elapsed * 0.0028);
    this.score += dt * (9 + this.elapsed * 0.025);
    this.trackOffset = (this.trackOffset + dt * this.speed * 1.8) % 1;
    this.visualLane += (this.lane - this.visualLane) * Math.min(1, dt * 12);
    if (this.jumpTime > 0) this.jumpTime = Math.max(0, this.jumpTime - dt);

    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawnRow();
      this.spawnTimer = Math.max(0.56, 0.96 - this.elapsed * 0.0025);
    }

    this.updateTimer += dt;
    if (this.updateTimer > 0.08) {
      this.updateTimer = 0;
      this.emitUpdate();
    }

    for (const object of this.objects) {
      const previousZ = object.z;
      object.z -= dt * this.speed;

      if (!object.resolved && previousZ > PLAYER_Z && object.z <= PLAYER_Z) {
        object.resolved = true;
        const inLane = Math.abs(this.visualLane - object.lane) < 0.38;
        if (inLane && object.type === 'collectible') {
          this.collect(object);
        } else if (inLane && object.type === 'obstacle' && this.getJumpOffset() < 48) {
          this.gameOver();
          break;
        }
      }
    }

    this.objects = this.objects.filter((object) => !object.remove && object.z > -0.08);

    this.particles.forEach((particle) => {
      particle.life -= dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.vy += 260 * dt;
    });
    this.particles = this.particles.filter((particle) => particle.life > 0);
  }

  frame(time) {
    if (this.destroyed) return;
    const dt = Math.min((time - this.lastTime) / 1000, 0.034);
    this.lastTime = time;
    if (this.mode === 'running') this.update(dt);
    this.draw();
    this.raf = requestAnimationFrame(this.frame);
  }

  project(lane, z) {
    const t = clamp(1 - z, 0, 1);
    const depth = Math.pow(t, 1.45);
    return {
      x: WIDTH / 2 + (lane - 1) * 190 * (0.06 + 0.94 * depth),
      y: HORIZON + (HEIGHT - HORIZON) * depth,
      scale: 0.07 + 0.93 * depth,
      t,
    };
  }

  drawCover(image) {
    const ctx = this.ctx;
    const scale = Math.max(WIDTH / image.naturalWidth, HEIGHT / image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    ctx.drawImage(image, (WIDTH - width) / 2, (HEIGHT - height) / 2, width, height);
  }

  hasImage(key) {
    const image = this.images[key];
    return image?.complete && image.naturalWidth > 0;
  }

  drawBackground() {
    const ctx = this.ctx;
    if (this.hasImage('background')) {
      this.drawCover(this.images.background);
      ctx.fillStyle = 'rgba(4, 10, 24, 0.16)';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
      return;
    }
    const gradient = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    gradient.addColorStop(0, '#111c3a');
    gradient.addColorStop(1, '#080e1a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
  }

  drawTrack() {
    const ctx = this.ctx;
    const topLeft = this.project(-0.65, 1);
    const topRight = this.project(2.65, 1);
    const bottomLeft = this.project(-0.65, 0);
    const bottomRight = this.project(2.65, 0);
    const roadGradient = ctx.createLinearGradient(0, HORIZON, 0, HEIGHT);
    roadGradient.addColorStop(0, 'rgba(30, 41, 59, 0.82)');
    roadGradient.addColorStop(1, 'rgba(5, 11, 22, 0.97)');

    ctx.beginPath();
    ctx.moveTo(topLeft.x, topLeft.y);
    ctx.lineTo(topRight.x, topRight.y);
    ctx.lineTo(bottomRight.x, bottomRight.y);
    ctx.lineTo(bottomLeft.x, bottomLeft.y);
    ctx.closePath();
    ctx.fillStyle = roadGradient;
    ctx.fill();

    for (let index = 0; index < 24; index += 1) {
      const z = 1 - ((index / 24 + this.trackOffset * 0.55) % 1);
      if (z <= 0 || z >= 1) continue;
      const left = this.project(-0.65, z);
      const right = this.project(2.65, z);
      ctx.beginPath();
      ctx.moveTo(left.x, left.y);
      ctx.lineTo(right.x, right.y);
      ctx.strokeStyle = `rgba(148, 163, 184, ${0.035 + left.t * 0.12})`;
      ctx.lineWidth = 1 + left.t * 4;
      ctx.stroke();
    }

    [0.5, 1.5].forEach((lane) => {
      for (let index = 0; index < 18; index += 1) {
        const z = 1 - ((index / 18 + this.trackOffset * 0.55) % 1);
        const nextZ = z - 0.026;
        if (z <= 0 || z >= 1 || nextZ < 0) continue;
        const start = this.project(lane, z);
        const end = this.project(lane, nextZ);
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);
        ctx.strokeStyle = `rgba(103, 232, 249, ${0.1 + start.t * 0.25})`;
        ctx.lineWidth = 1 + start.t * 3;
        ctx.stroke();
      }
    });

    [-0.65, 2.65].forEach((lane) => {
      const top = this.project(lane, 1);
      const bottom = this.project(lane, 0);
      ctx.beginPath();
      ctx.moveTo(top.x, top.y);
      ctx.lineTo(bottom.x, bottom.y);
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.58)';
      ctx.lineWidth = 3;
      ctx.stroke();
    });

    ctx.beginPath();
    ctx.moveTo(topLeft.x, topLeft.y);
    ctx.lineTo(topRight.x, topRight.y);
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.65)';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  drawFallback(type, x, y, size) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    if (type === 'collectible') {
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      for (let point = 0; point < 10; point += 1) {
        const radius = point % 2 ? size * 0.22 : size * 0.48;
        const angle = -Math.PI / 2 + (point * Math.PI) / 5;
        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius;
        if (point === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = type === 'runner' ? '#22d3ee' : '#fb7185';
      ctx.fillRect(-size * 0.35, -size * 0.8, size * 0.7, size * 0.8);
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(0, -size * 0.88, size * 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawObject(object) {
    if (object.z > 1.18 || object.z < -0.04 || object.remove) return;
    const ctx = this.ctx;
    const point = this.project(object.lane, object.z);
    const isCollectible = object.type === 'collectible';
    const size = (isCollectible ? 92 : 154) * point.scale;
    const bob = isCollectible ? Math.sin(this.elapsed * 5 + object.id) * 9 * point.scale : 0;
    const groundY = point.y + 18 * point.scale;
    const centerY = groundY - size * (isCollectible ? 0.95 : 0.5) + bob;
    const image = this.images[object.type];

    ctx.save();
    ctx.globalAlpha = clamp(point.t * 2.2, 0, 1);
    if (this.hasImage(object.type)) {
      ctx.drawImage(image, point.x - size / 2, centerY - size / 2, size, size);
    } else {
      this.drawFallback(object.type, point.x, centerY + size * 0.4, size);
    }
    ctx.restore();
  }

  drawPlayer() {
    const ctx = this.ctx;
    const point = this.project(this.visualLane, PLAYER_Z);
    const size = 184 * point.scale;
    const jumpOffset = this.getJumpOffset();
    const bob = this.mode === 'running' && this.jumpTime <= 0 ? Math.sin(this.elapsed * 15) * 3 : 0;
    const groundY = point.y + 24 * point.scale;
    const image = this.images.runner;

    ctx.save();
    ctx.globalAlpha = 0.32 - Math.min(jumpOffset / 500, 0.2);
    ctx.fillStyle = '#020617';
    ctx.beginPath();
    ctx.ellipse(point.x, groundY + 3, size * 0.28, size * 0.07, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (this.hasImage('runner')) {
      ctx.drawImage(image, point.x - size / 2, groundY - size - jumpOffset + bob, size, size);
    } else {
      this.drawFallback('runner', point.x, groundY - jumpOffset, size);
    }
  }

  drawParticles() {
    const ctx = this.ctx;
    this.particles.forEach((particle) => {
      ctx.save();
      ctx.globalAlpha = clamp(particle.life * 1.8, 0, 1);
      ctx.fillStyle = particle.color;
      ctx.fillRect(particle.x - 3, particle.y - 3, 6, 6);
      ctx.restore();
    });
  }

  drawSpeedLines() {
    if (this.speed < 0.25 || this.mode !== 'running') return;
    const ctx = this.ctx;
    const intensity = (this.speed - 0.25) / 0.18;
    ctx.save();
    ctx.strokeStyle = `rgba(103, 232, 249, ${0.08 + intensity * 0.15})`;
    ctx.lineWidth = 2;
    for (let index = 0; index < 12; index += 1) {
      const side = index % 2 ? 1 : -1;
      const x = WIDTH / 2 + side * (300 + (index % 4) * 55);
      const y = ((index * 79 + this.elapsed * 420) % 520) + 60;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + side * 12, y + 45 + intensity * 35);
      ctx.stroke();
    }
    ctx.restore();
  }

  draw() {
    this.ctx.clearRect(0, 0, WIDTH, HEIGHT);
    this.drawBackground();
    this.drawTrack();
    [...this.objects]
      .sort((a, b) => b.z - a.z)
      .forEach((object) => this.drawObject(object));
    this.drawPlayer();
    this.drawParticles();
    this.drawSpeedLines();
  }
}

export default function RunnerGame({ assets, bestScore, onGameOver, onExit }) {
  const canvasRef = useRef(null);
  const gameRef = useRef(null);
  const pointerStartRef = useRef(null);
  const callbackRef = useRef(onGameOver);
  const [mode, setMode] = useState('ready');
  const [hud, setHud] = useState({ score: 0, collected: 0, speed: 1 });
  const [lastRun, setLastRun] = useState({ score: 0, collected: 0 });
  callbackRef.current = onGameOver;

  useEffect(() => {
    const game = new RunnerEngine(canvasRef.current, assets, {
      onUpdate: setHud,
      onMode: (nextMode, stats) => {
        setMode(nextMode);
        if (nextMode === 'over') setLastRun(stats);
      },
      onGameOver: (score) => callbackRef.current(score),
    });
    gameRef.current = game;
    return () => {
      game.destroy();
      gameRef.current = null;
    };
  }, [assets]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const game = gameRef.current;
      if (!game || ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

      if (game.mode === 'running') {
        const actions = {
          ArrowLeft: () => game.move(-1),
          KeyA: () => game.move(-1),
          ArrowRight: () => game.move(1),
          KeyD: () => game.move(1),
          ArrowUp: () => game.jump(),
          KeyW: () => game.jump(),
          Space: () => game.jump(),
        };
        if (actions[event.code]) {
          event.preventDefault();
          actions[event.code]();
        }
      }

      if (['KeyP', 'Escape'].includes(event.code) && ['running', 'paused'].includes(game.mode)) {
        event.preventDefault();
        game.togglePause();
      }
    };
    const handleVisibility = () => {
      if (document.hidden) gameRef.current?.pause();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const handlePointerDown = (event) => {
    pointerStartRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start || gameRef.current?.mode !== 'running') return;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 24) return;
    if (Math.abs(deltaX) > Math.abs(deltaY)) gameRef.current.move(deltaX > 0 ? 1 : -1);
    else if (deltaY < 0) gameRef.current.jump();
  };

  const start = () => gameRef.current?.start();
  const isRunning = mode === 'running';
  const score = Math.floor(hud.score).toString().padStart(6, '0');

  return (
    <section className="screen game-screen">
      <div className="game-heading">
        <div>
          <div className="eyebrow"><span>03</span> PLAYABLE PREVIEW</div>
          <h1>Your runner is <em>live.</em></h1>
          <p>Built from your assets. No code written, no code needed.</p>
        </div>
        <button className="secondary-button" onClick={onExit}><ArrowLeft size={16} /> Back to guide</button>
      </div>

      <div className="panel game-panel">
        <div className="game-hud">
          <div className="hud-item score-item"><Trophy size={17} /><span><small>SCORE</small><strong>{score}</strong></span></div>
          <div className="hud-item"><Star size={17} /><span><small>COLLECTED</small><strong>{hud.collected}</strong></span></div>
          <div className="hud-item best-item"><SparklesIcon /><span><small>BEST THIS SESSION</small><strong>{Math.floor(bestScore).toString().padStart(6, '0')}</strong></span></div>
          <div className="hud-item speed-item"><Gauge size={17} /><span><small>SPEED</small><strong>{hud.speed.toFixed(1)}×</strong></span></div>
          <button
            className="pause-button"
            onClick={() => gameRef.current?.togglePause()}
            disabled={!['running', 'paused'].includes(mode)}
            aria-label={mode === 'paused' ? 'Resume game' : 'Pause game'}
          >
            {mode === 'paused' ? <Play size={19} /> : <Pause size={19} />}
            <span>{mode === 'paused' ? 'Resume' : 'Pause'}</span>
          </button>
        </div>

        <div className="canvas-wrap">
          <canvas
            ref={canvasRef}
            width={WIDTH}
            height={HEIGHT}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => { pointerStartRef.current = null; }}
            aria-label="Three-lane endless runner. Use left and right arrows to switch lanes and up arrow or space to jump."
          />

          {mode === 'ready' && (
            <div className="game-overlay">
              <div className="overlay-card">
                <span className="soft-badge">ENDLESS MODE</span>
                <h2>Ready to run?</h2>
                <p className="overlay-description">Switch between three lanes, jump over obstacles, and collect items for +100 points.</p>
                <div className="overlay-controls"><span><kbd>←</kbd><kbd>→</kbd> Move</span><span><kbd>↑</kbd> Jump</span><span>Swipe on touch</span></div>
                <button className="primary-button" onClick={start}><Play size={17} fill="currentColor" /> Start run</button>
              </div>
            </div>
          )}

          {mode === 'paused' && (
            <div className="game-overlay">
              <div className="overlay-card compact-overlay">
                <span className="soft-badge">TAKE A BREATH</span>
                <h2>Game paused</h2>
                <p className="overlay-description">Your run will wait right here.</p>
                <div className="overlay-button-row">
                  <button className="primary-button" onClick={() => gameRef.current?.resume()}><Play size={17} /> Resume</button>
                  <button className="secondary-button" onClick={start}><RotateCcw size={16} /> Restart</button>
                </div>
              </div>
            </div>
          )}

          {mode === 'over' && (
            <div className="game-overlay" aria-live="polite">
              <div className="overlay-card">
                <span className="soft-badge">RUN COMPLETE</span>
                <h2>Nice running!</h2>
                <div className="overlay-stats">
                  <span><small>SCORE</small><strong>{Math.floor(lastRun.score)}</strong></span>
                  <span><small>COLLECTED</small><strong>{lastRun.collected}</strong></span>
                  <span><small>BEST</small><strong>{Math.floor(Math.max(bestScore, lastRun.score))}</strong></span>
                </div>
                <div className="overlay-button-row">
                  <button className="primary-button" onClick={start}><RotateCcw size={16} /> Run again</button>
                  <button className="secondary-button" onClick={onExit}>Back to guide</button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="game-controls">
          <div className="keyboard-hints"><span><kbd>←</kbd><kbd>→</kbd> or <kbd>A</kbd><kbd>D</kbd> Switch</span><span><kbd>↑</kbd><kbd>W</kbd><kbd>Space</kbd> Jump</span></div>
          <div className="control-pad" aria-label="Touch game controls">
            <button onClick={() => gameRef.current?.move(-1)} disabled={!isRunning} aria-label="Move left"><ArrowLeft size={23} /></button>
            <button className="jump-control" onClick={() => gameRef.current?.jump()} disabled={!isRunning} aria-label="Jump"><ArrowUp size={23} /><span>JUMP</span></button>
            <button onClick={() => gameRef.current?.move(1)} disabled={!isRunning} aria-label="Move right"><ArrowRight size={23} /></button>
          </div>
          <div className="swipe-hint"><span>↔</span><p><strong>Swipe to move</strong><small>Swipe up to jump · P to pause</small></p></div>
        </div>
      </div>
    </section>
  );
}

function SparklesIcon() {
  return <Star size={17} className="best-star" />;
}
