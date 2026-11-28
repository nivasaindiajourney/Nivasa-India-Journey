import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';
import { installClickTracking } from './lib/analytics';

// WhatsApp / phone / email click events for Google Tag Manager (see src/lib/analytics.ts)
installClickTracking();

const container = document.getElementById('root')!;
const tree = (
      <BrowserRouter>
      <App />
    </BrowserRouter>
  );

// Pages are prerendered at build time (scripts/postbuild.ts), so hydrate when markup exists.
if (container.hasChildNodes()) {
  hydrateRoot(container, tree);
} else {
  createRoot(container).render(tree);
}
