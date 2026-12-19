import { Outlet } from 'react-router-dom';
import { SkipLink } from '../common/SkipLink';
import { ScrollToTop } from '../common/ScrollToTop';
import { Navbar } from '../navigation/Navbar';
import { Footer } from './Footer';

export function RootLayout() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-bg text-text workspace-grid-bg">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] workspace-radial-glow"
      />
      <ScrollToTop />
      <SkipLink />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
