import { useEffect, useRef } from 'react';
import { useRouter } from './hooks/useRouter';
import { useRevealFallback } from './hooks/useRevealFallback';
import ScrollProgressBar from './components/ScrollProgressBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import ResearchPage from './pages/ResearchPage';
import EarlyAccessPage from './pages/EarlyAccessPage';

export default function App() {
  const { route, navigate } = useRouter();
  const mainRef = useRef(null);
  const hasMountedRef = useRef(false);

  useRevealFallback(route);

  // Move keyboard/screen-reader focus to <main> on SPA route transitions
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [route]);

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <ScrollProgressBar />
      <Navbar route={route} navigate={navigate} />

      <main ref={mainRef} id="main-content" tabIndex={-1}>
        {route === '/' && <LandingPage navigate={navigate} />}
        {route === '/research' && <ResearchPage navigate={navigate} />}
        {route === '/early-access' && <EarlyAccessPage navigate={navigate} />}
      </main>

      <Footer navigate={navigate} />
    </div>
  );
}
