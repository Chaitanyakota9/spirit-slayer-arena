import { useEffect, useRef, useState } from 'react';
import Player from './components/Player.jsx';
import Spirit from './components/Spirit.jsx';
import Blackhole from './components/Blackhole.jsx';
import SlashFX from './components/SlashFX.jsx';
import HUD from './components/HUD.jsx';
import GameOver from './components/GameOver.jsx';
import IntroScreen from './components/IntroScreen.jsx';
import { useKeyboard } from './hooks/useKeyboard.js';
import { useGameLoop } from './hooks/useGameLoop.js';
import { ARENA_SIZE, distance, clamp } from './utils/geometry.js';
import { randomSpawnPoint } from './utils/spawn.js';
import { stripBackground } from './utils/processImage.js';
import { loadBest, saveBest } from './utils/storage.js';

const MAX_HP = 100;
const PLAYER_SPEED = 280;
const SPIRIT_SPEED = 75;
const ATTACK_RANGE = 95;
const ATTACK_COOLDOWN = 0.32;
const SPAWN_ANIM_MS = 750;
const SPIRIT_TOUCH_RADIUS = 34;
const TOUCH_DAMAGE = 10;

// Difficulty curve: spawn interval (s) vs elapsed seconds.
function spawnIntervalFor(t) {
  return Math.max(0.28, 1.4 - t * 0.035);
}
// How many spirits to release per spawn tick, by wave.
function batchSizeFor(wave) {
  if (wave >= 8) return 3;
  if (wave >= 5) return 2;
  if (wave >= 3 && Math.random() < 0.5) return 2;
  return 1;
}

function freshState() {
  return {
    player: { x: 200, y: 600, hp: MAX_HP, hitAt: 0 },
    spirits: [],
    portals: [],
    slashes: [],
    score: 0,
    wave: 1,
    elapsed: 0,
    nextSpawnAt: 0.6,
    attackReadyAt: 0,
    gameOver: false,
    recordCommitted: false,
  };
}

export default function App() {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'playing' | 'gameover'
  const [knightSrc, setKnightSrc] = useState(null);
  const [ghostSrc, setGhostSrc] = useState(null);
  const [best, setBest] = useState(() => loadBest());
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [, force] = useState(0);
  const stateRef = useRef(freshState());
  const keysRef = useKeyboard();
  const arenaRef = useRef(null);

  useEffect(() => {
    stripBackground('/knight.jpeg', { protectFrac: 0.6 })
      .then(setKnightSrc)
      .catch(() => setKnightSrc('/knight.jpeg'));
    stripBackground('/ghost.jpeg', { protectFrac: 0.55 })
      .then(setGhostSrc)
      .catch(() => setGhostSrc('/ghost.jpeg'));
  }, []);

  useEffect(() => {
    const fit = () => {
      const el = arenaRef.current;
      if (!el) return;
      const pad = 24;
      const max = Math.min(window.innerWidth - pad * 2, window.innerHeight - pad * 2);
      const scale = Math.min(1, max / ARENA_SIZE);
      el.style.setProperty('--arena-scale', scale);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  const startGame = () => {
    stateRef.current = freshState();
    setIsNewRecord(false);
    setPhase('playing');
  };

  const tryAttack = () => {
    const s = stateRef.current;
    if (s.gameOver) return;
    if (s.elapsed < s.attackReadyAt) return;
    s.attackReadyAt = s.elapsed + ATTACK_COOLDOWN;
    const id = `slash-${performance.now()}-${Math.random()}`;
    s.slashes.push({ id, x: s.player.x, y: s.player.y, t: 0 });
    s.spirits = s.spirits.filter((sp) => {
      if (sp.state !== 'alive') return true;
      const d = distance(sp.x, sp.y, s.player.x, s.player.y);
      if (d <= ATTACK_RANGE) {
        s.score += 1;
        return false;
      }
      return true;
    });
  };

  useEffect(() => {
    const onKey = (e) => {
      const k = e.key.toLowerCase();
      if (phase === 'intro' && (k === ' ' || k === 'enter')) {
        e.preventDefault();
        startGame();
        return;
      }
      if (phase === 'playing' && k === ' ') tryAttack();
      if (phase === 'gameover' && (k === 'r' || k === ' ' || k === 'enter')) {
        startGame();
      }
    };
    const el = arenaRef.current;
    const onDown = () => {
      if (phase === 'playing') tryAttack();
    };
    window.addEventListener('keydown', onKey);
    el?.addEventListener('mousedown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      el?.removeEventListener('mousedown', onDown);
    };
  }, [phase]);

  useGameLoop((dt) => {
    if (phase !== 'playing') return;
    const s = stateRef.current;
    if (s.gameOver) {
      if (!s.recordCommitted) {
        s.recordCommitted = true;
        const prev = loadBest();
        if (s.score > prev.score) {
          const next = { score: s.score, wave: s.wave };
          saveBest(next);
          setBest(next);
          setIsNewRecord(true);
        } else {
          setBest(prev);
          setIsNewRecord(false);
        }
        setPhase('gameover');
      }
      return;
    }
    s.elapsed += dt;

    const keys = keysRef.current;
    let dx = 0;
    let dy = 0;
    if (keys.has('w') || keys.has('arrowup')) dy -= 1;
    if (keys.has('s') || keys.has('arrowdown')) dy += 1;
    if (keys.has('a') || keys.has('arrowleft')) dx -= 1;
    if (keys.has('d') || keys.has('arrowright')) dx += 1;
    if (dx || dy) {
      const len = Math.hypot(dx, dy);
      s.player.x = clamp(s.player.x + (dx / len) * PLAYER_SPEED * dt, 40, ARENA_SIZE - 40);
      s.player.y = clamp(s.player.y + (dy / len) * PLAYER_SPEED * dt, 60, ARENA_SIZE - 40);
    }

    s.wave = 1 + Math.floor(s.elapsed / 12);

    if (s.elapsed >= s.nextSpawnAt) {
      const batch = batchSizeFor(s.wave);
      for (let i = 0; i < batch; i++) {
        const spot = randomSpawnPoint(s.player.x, s.player.y);
        if (!spot) continue;
        const id = `sp-${performance.now()}-${Math.random()}-${i}`;
        s.portals.push({ id, x: spot.x, y: spot.y, t: 0 });
        s.spirits.push({
          id,
          x: spot.x,
          y: spot.y,
          state: 'spawning',
          spawnT: 0,
        });
      }
      s.nextSpawnAt = s.elapsed + spawnIntervalFor(s.elapsed);
    }

    s.portals = s.portals.filter((p) => {
      p.t += dt * 1000;
      return p.t < SPAWN_ANIM_MS;
    });

    for (const sp of s.spirits) {
      if (sp.state === 'spawning') {
        sp.spawnT += dt * 1000;
        if (sp.spawnT >= SPAWN_ANIM_MS) sp.state = 'alive';
        continue;
      }
      const dxs = s.player.x - sp.x;
      const dys = s.player.y - sp.y;
      const dd = Math.hypot(dxs, dys) || 1;
      sp.x += (dxs / dd) * SPIRIT_SPEED * dt;
      sp.y += (dys / dd) * SPIRIT_SPEED * dt;
    }

    s.spirits = s.spirits.filter((sp) => {
      if (sp.state !== 'alive') return true;
      const d = distance(sp.x, sp.y, s.player.x, s.player.y);
      if (d < SPIRIT_TOUCH_RADIUS) {
        s.player.hp -= TOUCH_DAMAGE;
        s.player.hitAt = s.elapsed;
        return false;
      }
      return true;
    });

    s.slashes = s.slashes.filter((sl) => {
      sl.t += dt * 1000;
      return sl.t < 280;
    });

    if (s.player.hp <= 0) {
      s.player.hp = 0;
      s.gameOver = true;
    }

    force((n) => (n + 1) % 1000000);
  }, true);

  const s = stateRef.current;
  const flashing = s.elapsed - s.player.hitAt < 0.25;

  return (
    <div className="app">
      <div className="arena-wrap">
        <div className="arena" ref={arenaRef}>
          <div className="bonfire-glow" />
          {phase === 'playing' && s.portals.map((p) => (
            <Blackhole key={p.id} x={p.x} y={p.y} />
          ))}
          {phase === 'playing' && s.spirits.map((sp) => (
            <Spirit
              key={sp.id}
              x={sp.x}
              y={sp.y}
              src={ghostSrc}
              spawning={sp.state === 'spawning'}
            />
          ))}
          {phase !== 'intro' && (
            <Player
              x={s.player.x}
              y={s.player.y}
              hp={s.player.hp}
              src={knightSrc}
              flashing={flashing}
            />
          )}
          {phase === 'playing' && s.slashes.map((sl) => (
            <SlashFX key={sl.id} x={sl.x} y={sl.y} />
          ))}
          {phase === 'playing' && (
            <HUD score={s.score} hp={s.player.hp} maxHp={MAX_HP} wave={s.wave} />
          )}
          {phase === 'intro' && (
            <IntroScreen best={best} onStart={startGame} />
          )}
          {phase === 'gameover' && (
            <GameOver
              score={s.score}
              wave={s.wave}
              best={best}
              isNewRecord={isNewRecord}
              onRestart={startGame}
            />
          )}
          {phase === 'playing' && s.elapsed < 3.5 && (
            <div className="hint">
              WASD to move &middot; SPACE / CLICK to slash
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
