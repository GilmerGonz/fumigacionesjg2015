import { useState } from 'react';
import { COVERAGE_CITIES, WHATSAPP_URL } from '../data/siteData';
import { VenezuelaMap } from '../components/VenezuelaMap';

export function CoberturaPage() {
  const [selectedCity, setSelectedCity] = useState<'barquisimeto' | 'caracas' | null>(null);

  return (
    <>
      {/* HERO COBERTURA */}
      <section className="bg-surface-subtle py-2xl border-b border-outline">
        <div className="max-w-7xl mx-auto px-md md:px-xl">
          <div className="flex flex-col gap-md max-w-3xl">
            <span className="font-label text-label-sm uppercase text-primary">
              COBERTURA GEOGRÁFICA
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
              Nuestra cobertura.
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted">
              Atención en Barquisimeto y Caracas.
            </p>
          </div>
        </div>
      </section>

      {/* MAPA AMPLIO Y CIUDADES */}
      <section className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-md md:px-xl flex flex-col gap-2xl">
          <div className="bg-surface border border-outline rounded-card p-lg md:p-2xl flex items-center justify-center">
            <VenezuelaMap
              variant="full"
              selectedCity={selectedCity}
              onSelectCity={(city) =>
                setSelectedCity((prev) => (prev === city ? null : city))
              }
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            {COVERAGE_CITIES.map((city) => {
              const isSelected = selectedCity === city.id;
              return (
                <article
                  key={city.id}
                  onClick={() =>
                    setSelectedCity((prev) => (prev === city.id ? null : city.id))
                  }
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-md p-xl border rounded-card transition-colors duration-state-change cursor-pointer ${
                    isSelected
                      ? 'bg-turquesa-suave/40 border-primary'
                      : 'bg-surface-subtle border-outline'
                  }`}
                >
                  <div className="flex flex-col gap-xs">
                    <span className="font-label text-label-sm uppercase text-primary">
                      {city.name}
                    </span>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      {city.regionShort}
                    </h2>
                    <p className="font-body text-body-sm text-on-surface-muted">{city.detail}</p>
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center justify-center h-12 px-lg rounded-button bg-primary text-on-primary hover:bg-turquesa-hover transition-colors duration-state-change shrink-0 whitespace-nowrap"
                  >
                    <span className="font-label text-label-lg">CONSULTAR DISPONIBILIDAD</span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
