
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

console.log("MANGAix: Initializing Neural Engine...");

const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error("MANGAix: CRITICAL - Root element not found!");
  throw new Error("Could not find root element to mount to");
}

window.onerror = (msg, url, line, col, error) => {
  console.error("MANGAix: Neural Error Caught:", { msg, url, line, col, error });
  return false;
};

try {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log("MANGAix: Neural Engine Manifested.");
} catch (e) {
  console.error("MANGAix: Mounting Failed:", e);
}
