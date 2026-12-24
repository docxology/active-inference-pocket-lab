/**
 * @file ConceptMap.test.jsx — animation bounds and drift regression coverage
 */
import { describe, it, expect } from 'vitest';
import {
  CONCEPT_NODES,
  CONCEPT_MAP_DRIFT,
  CONCEPT_MAP_PADDING,
  CONCEPT_MAP_VIEWBOX,
  conceptNodePositions,
} from '../../utils/conceptMap';

describe('ConceptMap layout', () => {
  it('keeps every node inside the padded viewBox across a long run', () => {
    for (let t = 0; t <= 36000; t += 13) {
      for (const [index, node] of conceptNodePositions(t).entries()) {
        const seed = CONCEPT_NODES[index];
        expect(node.x).toBeGreaterThanOrEqual(CONCEPT_MAP_PADDING);
        expect(node.x).toBeLessThanOrEqual(CONCEPT_MAP_VIEWBOX.width - CONCEPT_MAP_PADDING);
        expect(node.y).toBeGreaterThanOrEqual(CONCEPT_MAP_PADDING);
        expect(node.y).toBeLessThanOrEqual(CONCEPT_MAP_VIEWBOX.height - CONCEPT_MAP_PADDING);
        expect(Math.abs(node.x - seed.x)).toBeLessThanOrEqual(CONCEPT_MAP_DRIFT);
        expect(Math.abs(node.y - seed.y)).toBeLessThanOrEqual(CONCEPT_MAP_DRIFT);
      }
    }
  });

  it('derives positions from immutable seeds without accumulating drift', () => {
    const seeds = CONCEPT_NODES.map(({ x, y }) => ({ x, y }));
    const first = conceptNodePositions(14400);
    const second = conceptNodePositions(14400);
    expect(second).toEqual(first);
    expect(CONCEPT_NODES.map(({ x, y }) => ({ x, y }))).toEqual(seeds);
  });
});
