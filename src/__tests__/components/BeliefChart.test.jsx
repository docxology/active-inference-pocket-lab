/**
 * @file BeliefChart.test.jsx — canvas fill styling regression coverage
 */
import { describe, it, expect, afterEach } from 'vitest';
import { render } from '@testing-library/react';
import BeliefChart from '../../components/interactive/BeliefChart';

const originalGetContext = HTMLCanvasElement.prototype.getContext;

function createRecordingContext(fills) {
  let fillStyle = '';
  return {
    setTransform() {},
    clearRect() {},
    beginPath() {},
    moveTo() {},
    lineTo() {},
    stroke() {},
    setLineDash() {},
    closePath() {},
    fill() {
      fills.push({ fillStyle, globalAlpha: this.globalAlpha });
    },
    get fillStyle() {
      return fillStyle;
    },
    set fillStyle(value) {
      fillStyle = value;
    },
    globalAlpha: 1,
  };
}

afterEach(() => {
  HTMLCanvasElement.prototype.getContext = originalGetContext;
});

describe('BeliefChart', () => {
  it('fills areas with each curve color at 15% global alpha', () => {
    const fills = [];
    HTMLCanvasElement.prototype.getContext = () => createRecordingContext(fills);
    const colors = ['rgba(124,107,255,1)', 'rgb(255,184,107)', '#6bcb77'];

    render(
      <BeliefChart
        curves={[
          { name: 'prior', mean: 0, sigma: 1, color: colors[0] },
          { name: 'likelihood', mean: 1, sigma: 1, color: colors[1] },
          { name: 'posterior', mean: 2, sigma: 1, color: colors[2] },
        ]}
      />,
    );

    expect(fills).toHaveLength(3);
    expect(fills.map((fill) => fill.fillStyle)).toEqual(colors);
    expect(fills.every((fill) => fill.globalAlpha === 0.15)).toBe(true);
  });
});
