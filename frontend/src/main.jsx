import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client'; // React 18+ root API
import './index.css'; // global CSS styles
import App from './App.jsx'; // main App component
import { BrowserRouter } from "react-router-dom"; // router for SPA navigation

// Find the root DOM element and create a React root
createRoot(document.getElementById('root')).render(
  // Wrap the app in BrowserRouter to enable routing
  <BrowserRouter>
    {/* StrictMode helps highlight potential problems in React during development */}
    <StrictMode>
      {/* Render the main App component */}
      <App />
    </StrictMode>
  </BrowserRouter>
);
