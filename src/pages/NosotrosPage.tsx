import { SITE_IMAGES, WHATSAPP_URL } from '../data/siteData';
import { SmartImage } from '../components/SmartImage';

export function NosotrosPage() {
  return (
    <>
      {/* HERO INSTITUCIONAL */}
      <section className="bg-surface-subtle py-2xl border-b border-outline">
        <div className="max-w-7xl mx-auto px-md md:px-xl grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-md">
            <span className="font-label text-label-sm uppercase text-secondary">
              CONTROL DE PLAGAS, SALUD PÚBLICA E HIGIENE INDUSTRIAL
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Servicios J &amp; G 2015 C.A.
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              Somos una empresa dedicada al área de control de plagas, con atención a clientes
              residenciales, comerciales e industriales en Barquisimeto y Caracas.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-card overflow-hidden border border-outline bg-surface">
              <SmartImage
                src={SITE_IMAGES.institutionalInspection.src}
                alt="Equipo técnico de Servicios J & G 2015 C.A. en inspección de salud pública"
                className="w-full aspect-[4/3] object-cover"
                fallbackIcon="verified_user"
                fallbackLabel="Servicios J & G 2015 C.A."
              />
            </div>
          </div>
        </div>
      </section>

      {/* PRESENTACIÓN INSTITUCIONAL Y ACTIVIDAD EMPRESARIAL */}
      <section className="bg-surface py-section border-b border-outline">
        <div className="max-w-7xl mx-auto px-md md:px-xl grid grid-cols-1 md:grid-cols-2 gap-xl">
          <article className="flex flex-col gap-md p-xl bg-surface border border-outline rounded-card">
            <div className="w-11 h-11 rounded-button bg-turquesa-suave text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                business
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-on-surface">
              Presentación institucional
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Servicios J &amp; G 2015 C.A., conocida comercialmente en redes sociales como
              Fumigaciones J&amp;G 2015, orienta su labor a la protección sanitaria de espacios
              habitados, establecimientos comerciales y entornos productivos.
            </p>
          </article>

          <article className="flex flex-col gap-md p-xl bg-surface border border-outline rounded-card">
            <div className="w-11 h-11 rounded-button bg-verde-institucional-suave text-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                health_and_safety
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-on-surface">
              Actividad empresarial
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Desarrollamos servicios especializados en control de plagas, fumigaciones, salud
              pública e higiene industrial, adaptados a las condiciones y exigencias de cada
              instalación.
            </p>
          </article>
        </div>
      </section>

      {/* TIPOS DE CLIENTES Y COBERTURA */}
      <section className="bg-surface-subtle py-section border-b border-outline">
        <div className="max-w-7xl mx-auto px-md md:px-xl flex flex-col gap-2xl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase text-primary">
              ALCANCE OPERATIVO
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Tipos de clientes atendidos y cobertura
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            <article className="p-lg bg-surface border border-outline rounded-card flex flex-col gap-sm">
              <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                home
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">Sector Residencial</h3>
              <p className="font-body text-body-sm text-on-surface-muted">
                Viviendas, apartamentos y áreas domésticas.
              </p>
            </article>

            <article className="p-lg bg-surface border border-outline rounded-card flex flex-col gap-sm">
              <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                storefront
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">Sector Comercial</h3>
              <p className="font-body text-body-sm text-on-surface-muted">
                Locales, oficinas y establecimientos comerciales.
              </p>
            </article>

            <article className="p-lg bg-surface border border-outline rounded-card flex flex-col gap-sm">
              <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                factory
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">Sector Industrial</h3>
              <p className="font-body text-body-sm text-on-surface-muted">
                Almacenes, plantas y espacios productivos.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* RESPALDO SANITARIO */}
      <section className="bg-verde-institucional-suave py-section">
        <div className="max-w-7xl mx-auto px-md md:px-xl grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-card overflow-hidden border border-outline bg-surface">
              <SmartImage
                src={SITE_IMAGES.heroTechnician.src}
                alt="Técnico de Servicios J & G 2015 C.A. con equipamiento profesional"
                className="w-full aspect-[4/3] object-cover"
                fallbackIcon="verified_user"
                fallbackLabel="Respaldo sanitario"
              />
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-md">
            <div className="inline-flex items-center gap-xs px-md py-xs rounded-button bg-surface border border-outline self-start">
              <span
                className="material-symbols-outlined text-title-md text-secondary"
                aria-hidden="true"
              >
                verified_user
              </span>
              <span className="font-label text-label-sm uppercase text-secondary">
                RESPALDO SANITARIO
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Empresa avalada y registrada por Sanidad.
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Operamos con cobertura geográfica en Barquisimeto, estado Lara, y en Caracas, Distrito
              Capital, ofreciendo atención directa y solicitud de presupuestos mediante WhatsApp.
            </p>
            <div className="pt-sm">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-sm h-12 px-lg rounded-button bg-primary text-on-primary hover:bg-turquesa-hover transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="font-label text-label-lg">
                  SOLICITAR PRESUPUESTO POR WHATSAPP
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
