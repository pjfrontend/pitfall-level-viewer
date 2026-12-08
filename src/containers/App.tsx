import React from 'react';
import {Navigate, Route, Routes} from 'react-router-dom';
import './App.css';
import {NavBar} from '../components/NavBar';
import {StoreProps} from '../state/Store';
import {ExplorerPage} from '../pages/ExplorerPage';
import {LfsrLabPage} from '../pages/LfsrLabPage';
import {HowItWorksPage} from '../pages/HowItWorksPage';

export const App = ({store}: {store: StoreProps}): JSX.Element => (
  <div className="App">
    <NavBar />
    <main>
      <Routes>
        <Route path="/" element={<ExplorerPage store={store} />} />
        <Route path="/lab" element={<LfsrLabPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
    <footer className="footer">
      Built with TypeScript, React and a lot of XOR. Not affiliated with
      Activision.
    </footer>
  </div>
);
