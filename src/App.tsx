import {useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {type PageId} from './data/schoolData';
import {AboutPage} from './pages/AboutPage';
import {AcademicsPage} from './pages/AcademicsPage';
import {AlumniPage} from './pages/AlumniPage';
import {ContactPage} from './pages/ContactPage';
import {EventsPage} from './pages/EventsPage';
import {FacilitiesPage} from './pages/FacilitiesPage';
import {HomePage} from './pages/HomePage';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'academics',
  'facilities',
  'events',
  'alumni',
  'contact',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getInitialPage());
      window.scrollTo({top: 0, behavior: 'auto'});
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const handleNavigate = (page: PageId) => {
    if (page !== activePage) {
      window.location.hash = page === 'home' ? '' : page;
      setActivePage(page);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#142236]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {activePage === 'academics' && <AcademicsPage />}
        {activePage === 'facilities' && <FacilitiesPage />}
        {activePage === 'events' && <EventsPage />}
        {activePage === 'alumni' && <AlumniPage />}
        {activePage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
