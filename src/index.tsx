import React from 'react';
import {createRoot} from 'react-dom/client';
import './index.css';
import {App} from './containers/App';
import {HashRouter} from 'react-router-dom';
import {store} from './state/Store';

createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <HashRouter>
      <App store={store} />
    </HashRouter>
  </React.StrictMode>
);
