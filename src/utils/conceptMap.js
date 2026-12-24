/**
 * @file conceptMap.js — deterministic ConceptMap layout and animation helpers
 * @module utils/conceptMap
 */

/** Node seed positions arranged by module affiliation (lightly clustered). */
export const CONCEPT_NODES = [
  { id: 'prior', x: 60, y: 60, mod: 1 },
  { id: 'posterior', x: 120, y: 40, mod: 2 },
  { id: 'likelihood', x: 180, y: 60, mod: 2 },
  { id: 'surprise', x: 240, y: 40, mod: 1 },
  { id: 'freeEnergy', x: 160, y: 140, mod: 3 },
  { id: 'kl', x: 80, y: 170, mod: 3 },
  { id: 'entropy', x: 240, y: 170, mod: 3 },
  { id: 'generativeModel', x: 60, y: 230, mod: 4 },
  { id: 'hierarchical', x: 160, y: 230, mod: 4 },
  { id: 'precision', x: 260, y: 230, mod: 4 },
  { id: 'predictiveCoding', x: 110, y: 300, mod: 5 },
  { id: 'messagePassing', x: 210, y: 300, mod: 5 },
  { id: 'matrixA', x: 60, y: 360, mod: 6 },
  { id: 'matrixB', x: 160, y: 360, mod: 6 },
  { id: 'expectedFreeEnergy', x: 260, y: 360, mod: 6 },
  { id: 'pomdp', x: 120, y: 420, mod: 7 },
  { id: 'policy', x: 220, y: 420, mod: 7 },
  { id: 'generalizedCoordinates', x: 60, y: 480, mod: 8 },
  { id: 'gradientFlow', x: 170, y: 480, mod: 8 },
  { id: 'modelEvidence', x: 270, y: 480, mod: 9 },
  { id: 'markovBlanket', x: 120, y: 540, mod: 10 },
  { id: 'selfEvidence', x: 220, y: 540, mod: 10 },
];

export const CONCEPT_MAP_VIEWBOX = { width: 320, height: 600 };
export const CONCEPT_MAP_PADDING = 28;
export const CONCEPT_MAP_DRIFT = 2;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Derive an animated node position from its immutable seed coordinates.
 * The offset is always relative to the seed, so repeated frames never drift.
 *
 * @param {{id: string, x: number, y: number, mod: number}} node
 * @param {number} t - animation tick
 * @returns {{id: string, x: number, y: number, mod: number}}
 */
export function conceptNodePosition(node, t) {
  const x = node.x + Math.sin(t * 0.01 + node.y * 0.02) * CONCEPT_MAP_DRIFT;
  const y = node.y + Math.cos(t * 0.01 + node.x * 0.02) * CONCEPT_MAP_DRIFT;
  return {
    ...node,
    x: clamp(x, CONCEPT_MAP_PADDING, CONCEPT_MAP_VIEWBOX.width - CONCEPT_MAP_PADDING),
    y: clamp(y, CONCEPT_MAP_PADDING, CONCEPT_MAP_VIEWBOX.height - CONCEPT_MAP_PADDING),
  };
}

/**
 * Return every node's position for a given animation tick.
 *
 * @param {number} t - animation tick
 * @returns {Array<{id: string, x: number, y: number, mod: number}>}
 */
export function conceptNodePositions(t) {
  return CONCEPT_NODES.map((node) => conceptNodePosition(node, t));
}
