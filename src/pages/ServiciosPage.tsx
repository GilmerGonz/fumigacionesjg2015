import { SERVICES, WHATSAPP_URL } from '../data/siteData';
import { SmartImage } from '../components/SmartImage';

export function ServiciosPage() {
  return (
    <>
      {/* HERO DE SERVICIOS */}
      <section className="bg-surface-subtle py-2xl border-b border-outline">
        <div className="max-w-7xl mx-auto px-md md:px-xl">
          <div className="flex flex-col gap-md max-w-3xl">
            <span className="font-label text-label-sm uppercase text-primary">
              NUESTROS SERVICIOS
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Control profesional de plagas para diferentes espacios.
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              Atención residencial, comercial e industrial en Barquisimeto y Caracas, con respaldo de
              empresa avalada y registrada por Sanidad.
            </p>
          </div>
        </div>
      </section>

      {/* SECCIONES DE SERVICIO */}
      {SERVICES.map((service, index) => {
        const isReversed = index === 1;
        const bgClass = isReversed
          ? 'bg-surface-subtle py-section border-b border-outline'
          : index === 0
            ? 'bg-surface py-section border-b border-outline'
            : 'bg-surface py-section';

        return (
          <section key={service.id} id={service.id} className={bgClass}>
            <div className="max-w-7xl mx-auto px-md md:px-xl grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
              <div
                className={`lg:col-span-6 flex flex-col gap-lg ${
                  isReversed ? 'order-1 lg:order-2' : ''
                }`}
              >
                <span className="font-label text-label-sm uppercase text-primary">
                  {service.sectorLabel}
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  {service.shortTitle}
                </h2>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  {service.fullDescription}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg pt-xs">
                  <div className="flex flex-col gap-xs">
                    <h3 className="font-title text-title-md text-on-surface">
                      Instalaciones atendidas
                    </h3>
                    <ul className="flex flex-col gap-xs text-body-sm text-on-surface-muted">
                      {service.facilities.map((facility) => (
                        <li key={facility} className="flex items-center gap-xs">
                          <span
                            className="material-symbols-outlined text-title-md text-turquesa-corporativo"
                            aria-hidden="true"
                          >
                            check
                          </span>
                          <span>{facility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-xs">
                    <h3 className="font-title text-title-md text-on-surface">
                      Beneficios generales
                    </h3>
                    <ul className="flex flex-col gap-xs text-body-sm text-on-surface-muted">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-center gap-xs">
                          <span
                            className="material-symbols-outlined text-title-md text-secondary"
                            aria-hidden="true"
                          >
                            verified
                          </span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-xs">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-sm h-12 px-lg rounded-button bg-primary text-on-primary hover:bg-turquesa-hover transition-colors duration-state-change whitespace-nowrap"
                  >
                    <span className="font-label text-label-lg">SOLICITAR PRESUPUESTO</span>
                  </a>
                </div>
              </div>

              <div className={`lg:col-span-6 ${isReversed ? 'order-2 lg:order-1' : ''}`}>
                <div
                  className={`rounded-card overflow-hidden border border-outline ${
                    isReversed ? 'bg-surface' : 'bg-surface-subtle'
                  }`}
                >
                  <SmartImage
                    src={service.image.src}
                    alt={service.image.alt}
                    className="w-full aspect-video object-cover"
                    fallbackIcon="pest_control"
                    fallbackLabel={service.shortTitle}
                  />
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA FINAL */}
      <section className="bg-secondary py-section">
        <div className="max-w-4xl mx-auto px-md md:px-xl text-center flex flex-col items-center gap-lg">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary text-balance">
            ¿Necesitas información sobre nuestros servicios?
          </h2>
          <p className="font-body text-body-lg text-on-secondary max-w-prose text-pretty">
            Solicita tu presupuesto directamente por WhatsApp y recibe orientación según el tipo de
            espacio.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-sm h-12 px-xl rounded-button bg-surface text-primary hover:bg-turquesa-suave transition-colors duration-state-change whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              chat
            </span>
            <span className="font-label text-label-lg">
              SOLICITAR PRESUPUESTO POR WHATSAPP
            </span>
          </a>
        </div>
      </section>
    </>
  );
}
