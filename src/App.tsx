/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileWhatsAppButton } from './components/MobileWhatsAppButton';
import { PAGE_TITLES, PageRoute } from './data/siteData';
import { CoberturaPage } from './pages/CoberturaPage';
import { ContactoPage } from './pages/ContactoPage';
import { InicioPage } from './pages/InicioPage';
import { NosotrosPage } from './pages/NosotrosPage';
import { ServiciosPage } from './pages/ServiciosPage';

function parseRouteFromLocation(): { page: PageRoute; sectionHash?: string } {
  const rawHash = window.location.hash.replace(/^#/, '').toLowerCase();
  if (rawHash.startsWith('servicios-')) {
    const section = rawHash.replace('servicios-', '');
    return { page: 'servicios', sectionHash: section };
  }
  if (rawHash === 'servicios') return { page: 'servicios' };
  if (rawHash === 'nosotros') return { page: 'nosotros' };
  if (rawHash === 'cobertura') return { page: 'cobertura' };
  if (rawHash === 'contacto') return { page: 'contacto' };
  if (rawHash === 'inicio') return { page: 'inicio' };

  const pathname = window.location.pathname.toLowerCase();
  if (pathname.includes('servicios')) return { page: 'servicios' };
  if (pathname.includes('nosotros')) return { page: 'nosotros' };
  if (pathname.includes('cobertura')) return { page: 'cobertura' };
  if (pathname.includes('contacto')) return { page: 'contacto' };

  return { page: 'inicio' };
}

export default function App() {
  const [routeState, setRouteState] = useState<{ page: PageRoute; sectionHash?: string }>(() =>
    parseRouteFromLocation()
  );

  const navigate = useCallback((page: PageRoute, sectionHash?: string) => {
    const nextHash = sectionHash ? `#${page}-${sectionHash}` : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setRouteState({ page, sectionHash });
  }, []);

  useEffect(() => {
    const handleHashOrPop = () => {
      setRouteState(parseRouteFromLocation());
    };
    window.addEventListener('hashchange', handleHashOrPop);
    window.addEventListener('popstate', handleHashOrPop);
    return () => {
      window.removeEventListener('hashchange', handleHashOrPop);
      window.removeEventListener('popstate', handleHashOrPop);
    };
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[routeState.page];

    if (routeState.sectionHash) {
      const targetId = routeState.sectionHash;
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [routeState]);

  const renderPage = () => {
    switch (routeState.page) {
      case 'servicios':
        return <ServiciosPage />;
      case 'nosotros':
        return <NosotrosPage />;
      case 'cobertura':
        return <CoberturaPage />;
      case 'contacto':
        return <ContactoPage />;
      case 'inicio':
      default:
        return <InicioPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      <Header currentPage={routeState.page} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <MobileWhatsAppButton />
    </div>
  );
}
