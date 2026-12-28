import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { PageId } from './data/portfolioData';
import './index.css';

function resolveCurrentPage(rootEl: HTMLElement): PageId {
  const fromAttr = rootEl.dataset.page as PageId | undefined;
  const validPages: PageId[] = [
    'home',
    'about',
    'expertise',
    'projects',
    'experience',
    'contact',
  ];
  if (fromAttr && validPages.includes(fromAttr)) {
    return fromAttr;
  }

  const pathname = window.location.pathname.toLowerCase();
  if (pathname.includes('about')) return 'about';
  if (pathname.includes('expertise')) return 'expertise';
  if (pathname.includes('projects')) return 'projects';
  if (pathname.includes('experience')) return 'experience';
  if (pathname.includes('contact')) return 'contact';
  return 'home';
}

const rootElement = document.getElementById('root')!;
const currentPage = resolveCurrentPage(rootElement);

createRoot(rootElement).render(<App currentPage={currentPage} />);
