import { INSTAGRAM_URL, NAV_ITEMS, PageRoute, SITE_IMAGES, WHATSAPP_URL } from '../data/siteData';
import { SmartImage } from './SmartImage';

interface FooterProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-surface border-t border-outline pt-2xl pb-xl">
      <div className="max-w-7xl mx-auto px-md md:px-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-xl pb-2xl border-b border-outline">
          <div className="flex flex-col gap-md">
            <SmartImage
              src={SITE_IMAGES.logo.src}
              alt="Servicios J & G 2015 C.A."
              className="h-14 w-auto object-contain self-start"
              fallbackIcon="verified_user"
              fallbackLabel="Servicios J & G 2015 C.A."
            />
            <p className="font-body text-body-sm text-on-surface-muted text-pretty">
              Control de plagas, salud pública e higiene industrial para espacios residenciales,
              comerciales e industriales. Empresa avalada y registrada por Sanidad.
            </p>
          </div>

          <div className="flex flex-col gap-sm">
            <h3 className="font-label text-label-sm uppercase text-on-surface">NAVEGACIÓN</h3>
            <ul className="flex flex-col gap-xs">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-sm">
            <h3 className="font-label text-label-sm uppercase text-on-surface">SERVICIOS</h3>
            <ul className="flex flex-col gap-xs">
              <li>
                <a
                  href="#servicios-residencial"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('servicios', 'residencial');
                  }}
                  className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors"
                >
                  Residencial
                </a>
              </li>
              <li>
                <a
                  href="#servicios-comercial"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('servicios', 'comercial');
                  }}
                  className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors"
                >
                  Comercial
                </a>
              </li>
              <li>
                <a
                  href="#servicios-industrial"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('servicios', 'industrial');
                  }}
                  className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors"
                >
                  Industrial
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-sm">
            <h3 className="font-label text-label-sm uppercase text-on-surface">CONTACTO</h3>
            <ul className="flex flex-col gap-xs">
              <li>
                <a
                  href="#cobertura"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('cobertura');
                  }}
                  className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors"
                >
                  Barquisimeto
                </a>
              </li>
              <li>
                <a
                  href="#cobertura"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('cobertura');
                  }}
                  className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors"
                >
                  Caracas
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-primary hover:text-turquesa-hover font-semibold transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-primary hover:text-turquesa-hover font-semibold transition-colors"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-lg flex flex-col sm:flex-row items-center justify-between gap-sm">
          <p className="font-body text-body-sm text-on-surface-muted">
            © 2026 Servicios J &amp; G 2015 C.A. Todos los derechos reservados.
          </p>
          <p className="font-body text-body-sm text-on-surface-muted">Fumigaciones J&amp;G 2015</p>
        </div>
      </div>
    </footer>
  );
}
