import { ARENA_SIZE, distance } from './geometry.js';

const BONFIRE = { x: 400, y: 360, radius: 150 };
const TOP_WALL = { x: 0, y: 0, w: ARENA_SIZE, h: 140 };
const RIGHT_WOOD = { x: 540, y: 130, w: ARENA_SIZE - 540, h: 330 };
const SPAWN_MARGIN = 60;

function inRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

function inCircle(x, y, c) {
  return distance(x, y, c.x, c.y) < c.radius;
}

function isForbidden(x, y) {
  if (inCircle(x, y, BONFIRE)) return true;
  if (inRect(x, y, TOP_WALL)) return true;
  if (inRect(x, y, RIGHT_WOOD)) return true;
  return false;
}

export function isWalkable(x, y) {
  if (x < SPAWN_MARGIN || x > ARENA_SIZE - SPAWN_MARGIN) return false;
  if (y < SPAWN_MARGIN || y > ARENA_SIZE - SPAWN_MARGIN) return false;
  return !isForbidden(x, y);
}

export function randomSpawnPoint(playerX, playerY, minDistFromPlayer = 180) {
  for (let i = 0; i < 30; i++) {
    const x = SPAWN_MARGIN + Math.random() * (ARENA_SIZE - 2 * SPAWN_MARGIN);
    const y = SPAWN_MARGIN + Math.random() * (ARENA_SIZE - 2 * SPAWN_MARGIN);
    if (isForbidden(x, y)) continue;
    if (distance(x, y, playerX, playerY) < minDistFromPlayer) continue;
    return { x, y };
  }
  return null;
}
