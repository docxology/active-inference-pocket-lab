/**
 * @file ConceptMap.jsx — Interactive concept graph
 * @description Force-directed visualization of the main concepts covered
 * across all 10 modules. Tapping a node reveals its plain-language
 * definition. Used by Module 10 (The Whole Orbit).
 *
 * @module components/interactive/ConceptMap
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { getGlossaryEntry } from '../../data/glossary';
import './ConceptMap.css';
import { useAnimationEnabled } from '../../utils/useAnimationEnabled';
import { CONCEPT_NODES as NODES, conceptNodePositions } from '../../utils/conceptMap';

const EDGES = [
  ['prior', 'posterior'],
  ['posterior', 'likelihood'],
  ['likelihood', 'surprise'],
  ['surprise', 'freeEnergy'],
  ['freeEnergy', 'kl'],
  ['freeEnergy', 'entropy'],
  ['freeEnergy', 'generativeModel'],
  ['generativeModel', 'hierarchical'],
  ['hierarchical', 'precision'],
  ['precision', 'predictiveCoding'],
  ['predictiveCoding', 'messagePassing'],
  ['generativeModel', 'matrixA'],
  ['matrixA', 'matrixB'],
  ['matrixB', 'expectedFreeEnergy'],
  ['expectedFreeEnergy', 'pomdp'],
  ['pomdp', 'policy'],
  ['freeEnergy', 'gradientFlow'],
  ['gradientFlow', 'generalizedCoordinates'],
  ['expectedFreeEnergy', 'modelEvidence'],
  ['modelEvidence', 'markovBlanket'],
  ['markovBlanket', 'selfEvidence'],
  ['selfEvidence', 'freeEnergy'],
];

const MOD_COLORS = [
  '#ff6b6b', // 1
  '#7c6bff',
  '#6bcb77',
  '#ffb86b',
  '#ff6b6b',
  '#7c6bff',
  '#6bcb77',
  '#ffb86b',
  '#ff6b6b',
  '#7c6bff',
];

/**
 * ConceptMap — tap a node to learn its meaning.
 */
export default function ConceptMap() {
  const animationEnabled = useAnimationEnabled();
  const svgRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [tick, setTick] = useState(0);

  // Very-light force simulation — just enough springiness to feel alive.
  useEffect(() => {
    if (!animationEnabled) return;
    let raf;
    let t = 0;
    function frame() {
      t += 1;
      if (t % 4 === 0) setTick(t);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [animationEnabled]);

  const positions = useMemo(
    () => (animationEnabled && tick > 0 ? conceptNodePositions(tick) : NODES),
    [animationEnabled, tick],
  );

  const nodeMap = Object.fromEntries(positions.map((n) => [n.id, n]));
  const selNode = selected ? nodeMap[selected] : null;
  const entry = selected ? getGlossaryEntry(selected) : null;

  return (
    <div className="concept-map">
      <svg
        ref={svgRef}
        viewBox="0 0 320 600"
        className="concept-map__svg"
        role="group"
        aria-label="Concept map of active inference"
      >
        {EDGES.map(([a, b], i) => {
          const na = nodeMap[a];
          const nb = nodeMap[b];
          if (!na || !nb) return null;
          const isActive = selected && (selected === a || selected === b);
          return (
            <line
              key={i}
              x1={na.x}
              y1={na.y}
              x2={nb.x}
              y2={nb.y}
              stroke={isActive ? 'var(--color-accent)' : 'rgba(255,255,255,0.12)'}
              strokeWidth={isActive ? 1.5 : 1}
            />
          );
        })}
        {positions.map((n) => (
          <g
            key={n.id}
            transform={`translate(${n.x},${n.y})`}
            onClick={() => setSelected(n.id)}
            className={`concept-map__node ${selected === n.id ? 'sel' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={`Concept: ${getGlossaryEntry(n.id)?.term || n.id}`}
            aria-pressed={selected === n.id}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setSelected(n.id);
              }
            }}
          >
            <circle r="24" fill="transparent" />
            <circle r="9" fill={MOD_COLORS[n.mod - 1]} opacity={0.85} />
            <text y="22" textAnchor="middle" fontSize="9" fill="var(--color-text-secondary)">
              {n.id}
            </text>
          </g>
        ))}
      </svg>

      {entry && selNode && (
        <div className="concept-map__panel" role="status" aria-live="polite">
          <button
            className="concept-map__close"
            onClick={() => setSelected(null)}
            aria-label="Close definition"
          >
            ×
          </button>
          <h4>{entry.term}</h4>
          <p>{entry.short}</p>
          {entry.formal && <p className="concept-map__formal">{entry.formal}</p>}
          {entry.relatedModules?.length > 0 && (
            <p className="concept-map__hint">modules: {entry.relatedModules.join(', ')}</p>
          )}
        </div>
      )}

      {!entry && (
        <p className="concept-map__hint" style={{ textAlign: 'center' }}>
          tap a node to unfurl its meaning
        </p>
      )}
    </div>
  );
}
