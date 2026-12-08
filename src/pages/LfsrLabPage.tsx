import React, {useEffect, useMemo, useState} from 'react';
import {AtariButton} from '../components/AtariButton';
import {BitStrip} from '../components/BitStrip';
import {KeyValue} from '../components/KeyValue';
import {
  LFSR_CONFIGS,
  LfsrWidth,
  backwardTaps,
  feedbackBit,
  measurePeriod,
  stepBackward,
  stepForward,
} from '../helpers/Lfsr';
import {formatBin} from '../helpers/NumberFormatter';
import './pages.css';

const WIDTHS: LfsrWidth[] = [8, 16, 32];
/** Seeds taken from the original lfsr repo; 8 bit is Pitfall's screen 1. */
const SEEDS: Record<LfsrWidth, number> = {8: 0xc4, 16: 0xc4c4, 32: 1};

const hex = (v: number, width: LfsrWidth) =>
  '0x' + v.toString(16).toUpperCase().padStart(width / 4, '0');

const reversible8 = (): boolean => {
  for (let v = 1; v < 256; v++) {
    if (stepBackward(stepForward(v, 8), 8) !== v) return false;
  }
  return true;
};

export const LfsrLabPage = (): JSX.Element => {
  const [width, setWidth] = useState<LfsrWidth>(8);
  const [value, setValue] = useState(SEEDS[8]);
  const [steps, setSteps] = useState(0);
  const [running, setRunning] = useState(false);

  const cfg = LFSR_CONFIGS[width];
  const choose = (w: LfsrWidth) => {
    setWidth(w);
    setValue(SEEDS[w]);
    setSteps(0);
    setRunning(false);
  };
  const forward = () => {
    setValue(v => stepForward(v, width));
    setSteps(s => s + 1);
  };
  const backward = () => {
    setValue(v => stepBackward(v, width));
    setSteps(s => s - 1);
  };

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(forward, 140);
    return () => window.clearInterval(id);
  }, [running, width]);

  const bit = feedbackBit(value, width);
  const period = useMemo(
    () => (width === 32 ? null : measurePeriod(SEEDS[width], width)),
    [width]
  );
  const roundTrip = useMemo(reversible8, []);
  const equation = cfg.taps.map(t => `b${t}`).join(' ⊕ ');

  return (
    <div className="page lab">
      <section className="page-head">
        <p className="eyebrow">Linear feedback shift register</p>
        <h1>LFSR Lab</h1>
        <p className="lede">
          Push the register forward and back. The cyan bits are the taps:
          XOR them together and the answer slides in at bit 0.
        </p>
      </section>

      <div className="tabs" role="tablist" aria-label="Register width">
        {WIDTHS.map(w => (
          <button
            key={w}
            role="tab"
            aria-selected={w === width}
            className={w === width ? 'tab is-active' : 'tab'}
            onClick={() => choose(w)}
          >
            {w} bit
          </button>
        ))}
      </div>

      <div className="panel lab-register">
        <BitStrip value={value} width={width} tapBits={cfg.taps} />
        <p className="equation" data-testid="equation">
          new bit 0 = {equation} = <strong>{bit}</strong>
        </p>
        <div className="controls">
          <AtariButton label="< Back" onClick={backward} />
          <AtariButton label="Forward >" onClick={forward} />
          <AtariButton
            label={running ? 'Pause' : 'Auto-run'}
            active={running}
            onClick={() => setRunning(r => !r)}
          />
          <AtariButton label="Reset" onClick={() => choose(width)} />
        </div>
      </div>

      <div className="lab-grid">
        <div className="panel">
          <h2>State</h2>
          <KeyValue testId="lab-steps" label="Steps from seed" value={steps} />
          <KeyValue label="Hex" tone="tap" value={hex(value, width)} />
          <KeyValue label="Decimal" value={value.toLocaleString()} />
          {width === 8 && <KeyValue label="Binary" value={formatBin(value)} />}
          <KeyValue label="Seed" value={hex(SEEDS[width], width)} />
        </div>

        <div className="panel">
          <h2>Why it is reversible</h2>
          <p>
            Going forward shifts left and feeds in a tap XOR. Going back
            shifts right and recovers the lost top bit from taps{' '}
            <code>{backwardTaps(width).map(t => `b${t}`).join(' ⊕ ')}</code>.
          </p>
          <p data-testid="roundtrip">
            {width === 8 &&
              (roundTrip
                ? '✓ Verified live: back(forward(x)) = x for all 255 states.'
                : '✗ Round trip failed.')}
            {width !== 8 &&
              'Same idea at this width. The unit tests check it on sampled states.'}
          </p>
        </div>
      </div>

      <div className="panel">
        <h2>All three registers</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Width</th>
                <th>Forward taps</th>
                <th>Polynomial</th>
                <th>Period</th>
              </tr>
            </thead>
            <tbody>
              {WIDTHS.map(w => (
                <tr key={w} data-active={w === width || undefined}>
                  <td>{w} bit</td>
                  <td>{LFSR_CONFIGS[w].taps.map(t => `b${t}`).join(' ')}</td>
                  <td>
                    <code>{LFSR_CONFIGS[w].polynomial}</code>
                  </td>
                  <td>
                    {LFSR_CONFIGS[w].period.toLocaleString()}
                    {w === 32 ? ' (by design)' : ' (measured)'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="hint" data-testid="period-note">
          {period !== null
            ? `Counted live: ${period.toLocaleString()} steps from the seed back to itself.`
            : '2³² − 1 is too many steps to loop in a browser tab. The taps are maximal length, so every non-zero value appears exactly once.'}
        </p>
      </div>
    </div>
  );
};
