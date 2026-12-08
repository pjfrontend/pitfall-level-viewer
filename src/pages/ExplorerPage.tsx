import React, {useEffect} from 'react';
import {observer} from 'mobx-react';
import {AtariButton} from '../components/AtariButton';
import {BitStrip} from '../components/BitStrip';
import {NumberDisplay} from '../components/NumberDisplay';
import {ScreenDisplay} from '../components/ScreenDisplay';
import {StageDataPanel} from '../components/StageDataPanel';
import {StoreProps, goToScreen, nextLevel} from '../state/Store';
import './pages.css';

export const ExplorerPage = observer(
  ({store}: {store: StoreProps}): JSX.Element => {
    useEffect(() => {
      const onKey = (e: KeyboardEvent) => {
        const el = e.target as HTMLElement | null;
        if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) {
          return;
        }
        if (e.key === 'ArrowLeft') nextLevel(store, -1);
        if (e.key === 'ArrowRight') nextLevel(store, 1);
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, [store]);

    return (
      <div className="page explorer">
        <section className="page-head">
          <p className="eyebrow">255 screens · 1 byte each · 0 bytes stored</p>
          <h1>Pitfall! Explorer</h1>
          <p className="lede">
            Walk the jungle one screen at a time. Every screen below is
            rebuilt from a single byte, and each step is one turn of a shift
            register.
          </p>
        </section>

        <div className="explorer-grid">
          <div className="explorer-main">
            <ScreenDisplay screenIndex={store.screenIndex} />
            <div className="controls">
              <AtariButton label="< Left" onClick={() => nextLevel(store, -1)} />
              <input
                className="slider"
                type="range"
                min={1}
                max={255}
                value={store.screenIndex}
                aria-label="Screen number"
                onChange={e => goToScreen(store, Number(e.target.value))}
              />
              <AtariButton label="Right >" onClick={() => nextLevel(store, 1)} />
            </div>
            <p className="hint">
              Tip: use <kbd>←</kbd> <kbd>→</kbd> on your keyboard.
            </p>
          </div>

          <aside className="explorer-side">
            <div className="panel">
              <NumberDisplay screenIndex={store.screenIndex} />
            </div>
            <div className="panel">
              <h2>The byte</h2>
              <BitStrip value={store.stageData} showFields />
              <p className="hint">
                Each colour is a slice of the byte that decides one part of
                the screen. <a href="#/how-it-works">How?</a>
              </p>
            </div>
            <div className="panel">
              <h2>What it decoded to</h2>
              <StageDataPanel stageData={store.stageData} />
            </div>
          </aside>
        </div>
      </div>
    );
  }
);
