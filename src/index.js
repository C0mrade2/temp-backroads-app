import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import {App} from './App'; //We are importing this file because
//This file is a place where our components meet

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
