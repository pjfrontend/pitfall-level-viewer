import React, {useMemo} from 'react';
import {Link} from 'react-router-dom';
import {BitStrip} from '../components/BitStrip';
import {getScreenDataByIndex} from '../helpers/PitfallAlgo';
import {getPitType} from '../helpers/ScreenAnalyser';
import {PIT_TYPES, PATH_OBJECTS, TREASURES, SCREEN_DATA_001} from '../state/constants';
import './pages.css';

const SOURCES = [
  ['Integer Math in JavaScript', 'https://james.darpinian.com/blog/integer-math-in-javascript'],
  ['MDN: Unsigned right shift', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unsigned_right_shift'],
  ['LFSR tap table (PDF)', 'https://datacipy.cz/lfsr_table.pdf'],
  ['Demystifying the LFSR', 'https://www.moria.us/articles/demystifying-the-lfsr/'],
  ['Pitfall LFSR analysis: Evoniuk', 'https://evoniuk.github.io/posts/pitfall.html'],
  ['Pitfall LFSR analysis: MeatFighter', 'https://meatfighter.com/pitfall/'],
  ['Pitfall reverse engineering: Samiam (1)', 'https://www.samiam.org/blog/20130608.html'],
  ['Pitfall reverse engineering: Samiam (2)', 'https://www.samiam.org/blog/20130616.html'],
];

export const HowItWorksPage = (): JSX.Element => {
  const pitCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (let i = 1; i <= 255; i++) {
      const pit = getPitType(getScreenDataByIndex(i));
      counts.set(pit, (counts.get(pit) ?? 0) + 1);
    }
    return counts;
  }, []);

  return (
    <article className="page how">
      <section className="page-head">
        <p className="eyebrow">Procedural generation, Atari style</p>
        <h1>How Pitfall! builds a world from one byte</h1>
        <p className="lede">
          The Atari 2600 cartridge has no map. There is no table of 255
          screens anywhere. Each screen is a single byte, and the next byte is
          computed from the current one.
        </p>
      </section>

      <section className="panel">
        <h2>1. The trick</h2>
        <p>
          Start at <code>0xC4</code>. That is screen 1. To walk right, run the
          byte through a shift register. The result is screen 2. Do it again
          for screen 3, and so on. Every screen is reproducible, so every
          player sees the same jungle, yet nothing has to be stored.
        </p>
        <BitStrip value={SCREEN_DATA_001} showFields />
      </section>

      <section className="panel">
        <h2>2. What an LFSR does</h2>
        <p>A linear feedback shift register has two moves:</p>
        <ol>
          <li>
            <strong>Feedback.</strong> XOR a few chosen bits (the{' '}
            <em>taps</em>) into one new bit.
          </li>
          <li>
            <strong>Shift.</strong> Slide the whole byte one place and drop
            the new bit in at the end.
          </li>
        </ol>
        <p>
          For Pitfall the taps are bits 7, 5, 4 and 3, and the register
          shifts left:
        </p>
        <pre className="code">{`new_bit = b7 ^ b5 ^ b4 ^ b3
next    = ((byte << 1) | new_bit) & 0xFF`}</pre>
        <p>
          This is <code>right_random</code> in the code, named for the
          direction the player walks. Try it in the{' '}
          <Link to="/lab">LFSR Lab</Link>.
        </p>
      </section>

      <section className="panel">
        <h2>3. Why exactly 255 screens</h2>
        <p>
          These taps are <em>maximal length</em>. The register visits every
          non-zero byte once, then returns to where it began. An 8 bit value
          has 256 states and zero is a trap (zero in, zero out), so the loop
          is 255 long. Walk off screen 255 and you land back on screen 1: the
          world is a ring. The viewer checks this by counting live.
        </p>
      </section>

      <section className="panel">
        <h2>4. Walking backwards is free</h2>
        <p>
          The step can be undone. Shift right instead, and rebuild the lost
          top bit from the other end:
        </p>
        <pre className="code">{`top  = b0 ^ b6 ^ b5 ^ b4
prev = (byte >> 1) | (top << 7)`}</pre>
        <p>
          That is <code>left_random</code>. Because the register is a single
          closed loop, going left from screen 1 lands on screen 255 (
          <code>0xE2</code>) with no special case. In polynomial terms the
          two directions are reciprocals: <code>x⁸+x⁶+x⁵+x⁴+1</code> forward
          and <code>x⁸+x⁴+x³+x²+1</code> backward.
        </p>
      </section>

      <section className="panel">
        <h2>5. Reading the byte as a screen</h2>
        <p>
          The byte is not a seed for more randomness. Its bits <em>are</em>{' '}
          the level, split into three slices:
        </p>
        <ul className="legend">
          <li data-field="tree">
            <strong>Bits 7–6</strong> pick one of 4 tree layouts.
          </li>
          <li data-field="pit">
            <strong>Bits 5–3</strong> pick one of 8 pit types.
          </li>
          <li data-field="object">
            <strong>Bits 2–0</strong> pick the object on the path.
          </li>
        </ul>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Bits 5–3</th>
                <th>Pit</th>
                <th>Screens</th>
              </tr>
            </thead>
            <tbody>
              {PIT_TYPES.map((pit, i) => (
                <tr key={pit}>
                  <td>
                    <code>{i.toString(2).padStart(3, '0')}</code>
                  </td>
                  <td>{pit}</td>
                  <td>{pitCounts.get(pit)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="hint">
          The screen counts are computed live from all 255 states. Pit types
          land close to evenly, which is what you want from a good
          pseudo-random source.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Bits 2–0</th>
                <th>Normal pit</th>
                <th>Treasure pit (index mod 4)</th>
              </tr>
            </thead>
            <tbody>
              {PATH_OBJECTS.map((obj, i) => (
                <tr key={obj}>
                  <td>
                    <code>{i.toString(2).padStart(3, '0')}</code>
                  </td>
                  <td>{obj}</td>
                  <td>{TREASURES[i % TREASURES.length]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel">
        <h2>6. Bits that do double duty</h2>
        <p>
          A few rules reuse bits for a second job, which saves space and
          makes neighbouring screens feel related:
        </p>
        <ul>
          <li>
            Only ladder pits (<code>000</code>, <code>001</code>) have a
            wall underground. Bit 7 picks the side: 1 is right, 0 is left.
            Every other screen gets a scorpion.
          </li>
          <li>
            Tar-with-vine and quicksand-with-vine always have a vine. A
            crocodile pit has no path object, and gets a vine only when bit
            1 is set.
          </li>
          <li>
            Bits 2–0 mean something else on the treasure pit, where they
            choose money, silver, gold or a ring.
          </li>
        </ul>
        <p>
          All of this lives in <code>ScreenAnalyser.ts</code>, and the
          Explorer shows each slice lighting up as you walk.
        </p>
      </section>

      <section className="panel">
        <h2>Further reading</h2>
        <ul className="links">
          {SOURCES.map(([label, href]) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noreferrer">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
};
