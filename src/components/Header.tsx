import { useState } from 'react';
import { NAV_ITEMS, PageRoute, SITE_IMAGES, WHATSAPP_URL } from '../data/siteData';
import { SmartImage } from './SmartImage';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline">
      <div className="max-w-7xl mx-auto px-md md:px-xl h-20 flex items-center justify-between gap-lg">
        <button
          type="button"
          onClick={() => handleLinkClick('inicio')}
          className="flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm cursor-pointer bg-transparent border-0 p-0"
          aria-label="Inicio Servicios J & G 2015 C.A."
        >
          <SmartImage
            src={SITE_IMAGES.logo.src}
            alt={SITE_IMAGES.logo.alt}
            className="h-14 w-auto object-contain"
            fallbackIcon="verified_user"
            fallbackLabel="Servicios J & G 2015 C.A."
          />
        </button>

        <nav className="hidden lg:flex items-center gap-xl" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'font-label text-label-lg text-primary border-b-2 border-primary py-xs whitespace-nowrap shrink-0'
                    : 'font-label text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change py-xs whitespace-nowrap shrink-0'
                }
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-sm shrink-0">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-sm h-12 px-lg rounded-button bg-primary text-on-primary hover:bg-turquesa-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">SOLICITAR PRESUPUESTO</span>
          </a>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-button bg-surface text-on-surface border border-outline hover:bg-surface-subtle transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-menu" className="lg:hidden bg-surface border-t border-outline px-md py-lg">
          <nav className="flex flex-col gap-md" aria-label="Navegación móvil">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={
                    isActive
                      ? 'font-label text-label-lg text-primary py-xs'
                      : 'font-label text-label-lg text-on-surface-muted hover:text-primary py-xs'
                  }
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-sm inline-flex items-center justify-center gap-sm h-12 px-lg rounded-button bg-primary text-on-primary hover:bg-turquesa-hover transition-colors duration-state-change"
            >
              <span className="font-label text-label-lg">SOLICITAR PRESUPUESTO</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
