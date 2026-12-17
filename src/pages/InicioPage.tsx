import { useState } from 'react';
import {
  COVERAGE_CITIES,
  PageRoute,
  SERVICES,
  SITE_IMAGES,
  WHATSAPP_URL,
} from '../data/siteData';
import { SmartImage } from '../components/SmartImage';
import { VenezuelaMap } from '../components/VenezuelaMap';

interface InicioPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function InicioPage({ onNavigate }: InicioPageProps) {
  const [selectedCity, setSelectedCity] = useState<'barquisimeto' | 'caracas' | null>(null);

  return (
    <>
      {/* 6.2 HERO PRINCIPAL */}
      <section className="bg-surface py-2xl md:py-3xl border-b border-outline">
        <div className="max-w-7xl mx-auto px-md md:px-xl grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-lg">
            <div className="flex items-center gap-sm">
              <span className="w-6 h-0.5 bg-turquesa-corporativo inline-block" aria-hidden="true" />
              <span className="w-2 h-0.5 bg-magenta inline-block" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-secondary">
                SERVICIOS PROFESIONALES DE CONTROL DE PLAGAS
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Protegemos tus espacios. Controlamos las plagas.
            </h1>

            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Soluciones profesionales para el control de plagas en hogares, comercios e
              instalaciones industriales. Atención en Barquisimeto y Caracas.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-md pt-xs">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-sm h-12 px-lg rounded-button bg-primary text-on-primary hover:bg-turquesa-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="font-label text-label-lg">SOLICITAR PRESUPUESTO</span>
              </a>

              <a
                href="#servicios"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('servicios');
                }}
                className="inline-flex items-center justify-center gap-sm h-12 px-lg rounded-button bg-surface text-primary border border-primary hover:bg-turquesa-suave focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="font-label text-label-lg">CONOCER NUESTROS SERVICIOS</span>
              </a>
            </div>

            {/* Tres indicadores horizontales */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-md pt-md border-t border-surface-muted">
              <div className="flex items-center gap-xs">
                <span
                  className="material-symbols-outlined text-title-md text-turquesa-corporativo"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="font-body text-body-sm text-on-surface">Atención residencial</span>
              </div>
              <div className="flex items-center gap-xs">
                <span
                  className="material-symbols-outlined text-title-md text-turquesa-corporativo"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="font-body text-body-sm text-on-surface">Atención comercial</span>
              </div>
              <div className="flex items-center gap-xs">
                <span
                  className="material-symbols-outlined text-title-md text-turquesa-corporativo"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="font-body text-body-sm text-on-surface">Atención industrial</span>
              </div>
            </div>

            <div className="inline-flex items-center gap-sm px-md py-sm rounded-button bg-verde-institucional-suave self-start">
              <span
                className="material-symbols-outlined text-title-md text-secondary"
                aria-hidden="true"
              >
                verified_user
              </span>
              <span className="font-body text-body-sm text-secondary font-semibold">
                Empresa avalada y registrada por Sanidad.
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-card overflow-hidden border border-outline bg-surface-subtle">
              <SmartImage
                src={SITE_IMAGES.heroTechnician.src}
                alt={SITE_IMAGES.heroTechnician.alt}
                className="w-full aspect-[4/3] object-cover"
                fallbackIcon="pest_control"
                fallbackLabel="Control profesional de plagas"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6.3 BARRA INSTITUCIONAL */}
      <section className="bg-surface-subtle border-b border-outline py-xl">
        <div className="max-w-7xl mx-auto px-md md:px-xl grid grid-cols-1 md:grid-cols-3 gap-lg">
          <div className="flex items-center gap-md">
            <div className="w-11 h-11 rounded-button bg-verde-institucional-suave text-secondary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                verified_user
              </span>
            </div>
            <p className="font-title text-title-md text-on-surface">
              Empresa avalada y registrada por Sanidad.
            </p>
          </div>

          <div className="flex items-center gap-md">
            <div className="w-11 h-11 rounded-button bg-turquesa-suave text-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                domain
              </span>
            </div>
            <p className="font-title text-title-md text-on-surface">
              Soluciones para diferentes tipos de instalaciones.
            </p>
          </div>

          <div className="flex items-center gap-md">
            <div className="w-11 h-11 rounded-button bg-verde-lima-suave text-secondary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                location_on
              </span>
            </div>
            <p className="font-title text-title-md text-on-surface">
              Atención en Barquisimeto y Caracas.
            </p>
          </div>
        </div>
      </section>

      {/* 6.4 SECCIÓN DE SERVICIOS */}
      <section className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-md md:px-xl flex flex-col gap-2xl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase text-primary">
              NUESTROS SERVICIOS
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Soluciones de control de plagas para cada espacio.
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Atendemos diferentes tipos de instalaciones con servicios orientados a las necesidades
              de cada cliente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col h-full bg-surface border border-outline rounded-card overflow-hidden hover:border-primary transition-colors duration-card-hover ease-card-hover"
              >
                <div className="aspect-video w-full bg-surface-muted overflow-hidden">
                  <SmartImage
                    src={service.image.src}
                    alt={service.image.alt}
                    className="w-full h-full object-cover"
                    fallbackIcon="pest_control"
                    fallbackLabel={service.title}
                  />
                </div>
                <div className="flex flex-col flex-1 justify-between p-lg gap-md">
                  <div className="flex flex-col gap-sm">
                    <span className="font-label text-label-sm text-primary">{service.code}</span>
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {service.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                      {service.shortDescription}
                    </p>
                  </div>
                  <footer className="pt-sm border-t border-surface-muted">
                    <a
                      href={`#servicios-${service.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('servicios', service.id);
                      }}
                      className="inline-flex items-center gap-xs text-primary hover:text-turquesa-hover transition-colors duration-state-change"
                    >
                      <span className="font-label text-label-lg">CONOCER SERVICIO</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </a>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6.5 SECCIÓN DE PROBLEMAS */}
      <section className="bg-surface-subtle py-section border-y border-outline">
        <div className="max-w-7xl mx-auto px-md md:px-xl grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-md">
            <div className="flex items-center gap-xs">
              <span className="w-3 h-1 bg-rojo-coral rounded-full inline-block" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-secondary">
                PREVENCIÓN Y CONTROL
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Un problema de plagas necesita atención profesional.
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              La presencia de plagas puede comprometer las condiciones de higiene, la tranquilidad y
              el funcionamiento de diferentes espacios.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-lg">
            <article className="flex flex-col gap-sm p-lg bg-surface border border-outline rounded-card">
              <div className="w-10 h-10 rounded-button bg-turquesa-suave text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  cleaning_services
                </span>
              </div>
              <h3 className="font-title text-title-md text-on-surface">Higiene de los espacios</h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                Mantenimiento de áreas limpias y resguardadas para la actividad diaria.
              </p>
            </article>

            <article className="flex flex-col gap-sm p-lg bg-surface border border-outline rounded-card">
              <div className="w-10 h-10 rounded-button bg-turquesa-suave text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  shield
                </span>
              </div>
              <h3 className="font-title text-title-md text-on-surface">
                Protección de instalaciones
              </h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                Resguardo oportuno de estructuras, depósitos, oficinas y áreas operativas.
              </p>
            </article>

            <article className="flex flex-col gap-sm p-lg bg-surface border border-outline rounded-card">
              <div className="w-10 h-10 rounded-button bg-verde-institucional-suave text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  health_and_safety
                </span>
              </div>
              <h3 className="font-title text-title-md text-on-surface">Condiciones sanitarias</h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                Atención alineada con criterios de salud pública e higiene industrial.
              </p>
            </article>

            <article className="flex flex-col gap-sm p-lg bg-surface border border-outline rounded-card">
              <div className="w-10 h-10 rounded-button bg-verde-lima-suave text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  groups
                </span>
              </div>
              <h3 className="font-title text-title-md text-on-surface">
                Tranquilidad de habitantes y trabajadores
              </h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                Entornos seguros y ordenados para familias, clientes y equipos de trabajo.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 6.6 SECCIÓN DIFERENCIAL */}
      <section className="bg-verde-institucional-suave py-section border-b border-outline">
        <div className="max-w-7xl mx-auto px-md md:px-xl grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-lg">
            <span className="font-label text-label-sm uppercase text-secondary">
              RESPALDO INSTITUCIONAL
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Compromiso con la salud pública y la higiene industrial.
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              En Servicios J &amp; G 2015 C.A. trabajamos en el área de control de plagas, ofreciendo
              atención para espacios residenciales, comerciales e industriales. Nuestra empresa está
              avalada y registrada por Sanidad.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-xs">
              <div className="flex items-start gap-sm bg-surface p-md rounded-card border border-outline">
                <span
                  className="material-symbols-outlined text-headline-sm text-secondary shrink-0"
                  aria-hidden="true"
                >
                  verified_user
                </span>
                <span className="font-body text-body-sm text-on-surface font-semibold">
                  Identidad institucional
                </span>
              </div>
              <div className="flex items-start gap-sm bg-surface p-md rounded-card border border-outline">
                <span
                  className="material-symbols-outlined text-headline-sm text-primary shrink-0"
                  aria-hidden="true"
                >
                  pest_control
                </span>
                <span className="font-body text-body-sm text-on-surface font-semibold">
                  Especialización en control de plagas
                </span>
              </div>
              <div className="flex items-start gap-sm bg-surface p-md rounded-card border border-outline">
                <span
                  className="material-symbols-outlined text-headline-sm text-primary shrink-0"
                  aria-hidden="true"
                >
                  apartment
                </span>
                <span className="font-body text-body-sm text-on-surface font-semibold">
                  Atención en diferentes sectores
                </span>
              </div>
              <div className="flex items-start gap-sm bg-surface p-md rounded-card border border-outline">
                <span
                  className="material-symbols-outlined text-headline-sm text-secondary shrink-0"
                  aria-hidden="true"
                >
                  map
                </span>
                <span className="font-body text-body-sm text-on-surface font-semibold">
                  Cobertura en dos ciudades
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-card overflow-hidden border border-outline bg-surface">
              <SmartImage
                src={SITE_IMAGES.institutionalInspection.src}
                alt={SITE_IMAGES.institutionalInspection.alt}
                className="w-full aspect-[4/3] object-cover"
                fallbackIcon="verified_user"
                fallbackLabel="Salud pública e higiene industrial"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6.7 SECCIÓN DE COBERTURA */}
      <section className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-md md:px-xl flex flex-col gap-2xl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase text-primary">
              COBERTURA GEOGRÁFICA
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Estamos presentes en Barquisimeto y Caracas.
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Consulta nuestra cobertura y solicita información sobre la disponibilidad de atención
              en tu localidad.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
            <div className="lg:col-span-6 bg-surface-subtle border border-outline rounded-card p-lg flex items-center justify-center">
              <VenezuelaMap
                variant="compact"
                selectedCity={selectedCity}
                onSelectCity={(city) =>
                  setSelectedCity((prev) => (prev === city ? null : city))
                }
              />
            </div>

            <div className="lg:col-span-6 flex flex-col gap-lg">
              {COVERAGE_CITIES.map((city) => {
                const isSelected = selectedCity === city.id;
                return (
                  <article
                    key={city.id}
                    onClick={() =>
                      setSelectedCity((prev) => (prev === city.id ? null : city.id))
                    }
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-md p-lg bg-surface border rounded-card transition-colors duration-state-change cursor-pointer ${
                      isSelected ? 'border-primary bg-turquesa-suave/30' : 'border-outline'
                    }`}
                  >
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-sm uppercase text-primary">
                        {city.name}
                      </span>
                      <h3 className="font-headline text-headline-sm text-on-surface">
                        {city.regionFull}
                      </h3>
                    </div>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center h-12 px-lg rounded-button bg-surface text-primary border border-primary hover:bg-turquesa-suave transition-colors duration-state-change shrink-0 whitespace-nowrap"
                    >
                      <span className="font-label text-label-lg">CONSULTAR ATENCIÓN</span>
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6.8 CTA PRINCIPAL */}
      <section className="bg-secondary py-section">
        <div className="max-w-4xl mx-auto px-md md:px-xl text-center flex flex-col items-center gap-lg">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary text-balance">
            ¿Necesitas una solución para el control de plagas?
          </h2>
          <p className="font-body text-body-lg text-on-secondary max-w-prose text-pretty">
            Cuéntanos qué sucede en tu espacio y solicita información sobre nuestros servicios.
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
