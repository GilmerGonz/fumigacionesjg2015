import { FormEvent, useState } from 'react';
import { INSTAGRAM_URL, WHATSAPP_URL } from '../data/siteData';

interface FormErrors {
  name?: string;
  phone?: string;
  notes?: string;
}

export function ContactoPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Barquisimeto');
  const [service, setService] = useState('Residencial');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Ingresa tu nombre completo.';
    }
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    if (!phone.trim() || cleanPhone.length < 7) {
      nextErrors.phone = 'Ingresa un teléfono de contacto válido.';
    }
    if (!notes.trim()) {
      nextErrors.notes = 'Describe brevemente tu necesidad de atención.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <>
      {/* HERO CONTACTO */}
      <section className="bg-surface-subtle py-2xl border-b border-outline">
        <div className="max-w-7xl mx-auto px-md md:px-xl">
          <div className="flex flex-col gap-md max-w-3xl">
            <span className="font-label text-label-sm uppercase text-primary">
              CONTACTO DIRECTO
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Hablemos de tu necesidad de control de plagas.
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              Completa los siguientes datos y solicita información sobre nuestros servicios.
            </p>
          </div>
        </div>
      </section>

      {/* FORMULARIO Y CANALES DIRECTOS */}
      <section className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-md md:px-xl grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
          {/* Formulario */}
          <div className="lg:col-span-7 bg-surface border border-outline rounded-card p-lg md:p-xl">
            <form id="quote-form" className="flex flex-col gap-lg" noValidate onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
                <label className="flex flex-col gap-xs w-full">
                  <span className="font-label text-label-lg text-on-surface">Nombre completo</span>
                  <input
                    id="field-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Ej. Carlos Mendoza"
                    className={`w-full h-12 px-md rounded-button bg-surface border text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-turquesa-suave focus:outline-none transition-colors duration-state-change ${
                      errors.name ? 'border-error' : 'border-outline-strong'
                    }`}
                  />
                  {errors.name && (
                    <span id="error-name" role="alert" className="font-body text-body-sm text-error">
                      {errors.name}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-xs w-full">
                  <span className="font-label text-label-lg text-on-surface">
                    Teléfono de contacto
                  </span>
                  <input
                    id="field-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    placeholder="Ej. 0414 000 0000"
                    className={`w-full h-12 px-md rounded-button bg-surface border text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-turquesa-suave focus:outline-none transition-colors duration-state-change ${
                      errors.phone ? 'border-error' : 'border-outline-strong'
                    }`}
                  />
                  {errors.phone && (
                    <span
                      id="error-phone"
                      role="alert"
                      className="font-body text-body-sm text-error"
                    >
                      {errors.phone}
                    </span>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
                <label className="flex flex-col gap-xs w-full">
                  <span className="font-label text-label-lg text-on-surface">Ciudad</span>
                  <select
                    id="field-city"
                    name="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-12 px-md rounded-button bg-surface border border-outline-strong text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-turquesa-suave focus:outline-none transition-colors duration-state-change"
                  >
                    <option value="Barquisimeto">Barquisimeto, Estado Lara</option>
                    <option value="Caracas">Caracas, Distrito Capital</option>
                  </select>
                </label>

                <label className="flex flex-col gap-xs w-full">
                  <span className="font-label text-label-lg text-on-surface">Tipo de servicio</span>
                  <select
                    id="field-service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full h-12 px-md rounded-button bg-surface border border-outline-strong text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-turquesa-suave focus:outline-none transition-colors duration-state-change"
                  >
                    <option value="Residencial">Residencial</option>
                    <option value="Comercial">Comercial</option>
                    <option value="Industrial">Industrial</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-xs w-full">
                <span className="font-label text-label-lg text-on-surface">
                  Descripción de la necesidad
                </span>
                <textarea
                  id="field-notes"
                  name="notes"
                  rows={4}
                  required
                  value={notes}
                  onChange={(e) => {
                    setNotes(e.target.value);
                    if (errors.notes) setErrors((prev) => ({ ...prev, notes: undefined }));
                  }}
                  aria-invalid={Boolean(errors.notes)}
                  placeholder="Describe brevemente el tipo de espacio y tu requerimiento."
                  className={`w-full p-md rounded-button bg-surface border text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-turquesa-suave focus:outline-none transition-colors duration-state-change ${
                    errors.notes ? 'border-error' : 'border-outline-strong'
                  }`}
                />
                {errors.notes && (
                  <span id="error-notes" role="alert" className="font-body text-body-sm text-error">
                    {errors.notes}
                  </span>
                )}
              </label>

              {submitted && (
                <div
                  id="form-feedback"
                  className="p-md rounded-button bg-turquesa-suave border border-primary flex flex-col gap-sm"
                >
                  <p className="font-body text-body-sm text-on-surface font-semibold">
                    Datos listos para enviar por WhatsApp. Haz clic abajo para continuar tu
                    solicitud directamente con nuestro equipo.
                  </p>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    {name.trim()} · {phone.trim()} · {city} · Servicio {service}
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-sm h-11 px-lg rounded-button bg-primary text-on-primary hover:bg-turquesa-hover self-start transition-colors duration-state-change whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chat
                    </span>
                    <span className="font-label text-label-lg">CONTINUAR EN WHATSAPP</span>
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-sm h-12 px-xl rounded-button bg-primary text-on-primary hover:bg-turquesa-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change self-start cursor-pointer whitespace-nowrap"
              >
                <span className="font-label text-label-lg">SOLICITAR PRESUPUESTO</span>
              </button>
            </form>
          </div>

          {/* Canales directos y cobertura */}
          <div className="lg:col-span-5 flex flex-col gap-lg">
            <article className="p-xl bg-verde-institucional-suave border border-outline rounded-card flex flex-col gap-md">
              <span className="font-label text-label-sm uppercase text-secondary">
                ATENCIÓN INMEDIATA
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Contacto directo por WhatsApp
              </h2>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                Si prefieres atención directa, escríbenos por WhatsApp para solicitar tu presupuesto.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-sm h-12 px-lg rounded-button bg-primary text-on-primary hover:bg-turquesa-hover transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  chat
                </span>
                <span className="font-label text-label-lg">IR A WHATSAPP</span>
              </a>
            </article>

            <article className="p-xl bg-surface border border-outline rounded-card flex flex-col gap-md">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Canales y cobertura
              </h3>
              <div className="flex flex-col gap-sm">
                <div className="flex items-center gap-sm">
                  <span
                    className="material-symbols-outlined text-headline-sm text-primary"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <span className="font-body text-body-md text-on-surface">
                    Barquisimeto, Estado Lara
                  </span>
                </div>
                <div className="flex items-center gap-sm">
                  <span
                    className="material-symbols-outlined text-headline-sm text-primary"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <span className="font-body text-body-md text-on-surface">
                    Caracas, Distrito Capital
                  </span>
                </div>
                <div className="flex items-center gap-sm pt-xs border-t border-surface-muted">
                  <span
                    className="material-symbols-outlined text-headline-sm text-secondary"
                    aria-hidden="true"
                  >
                    public
                  </span>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-body-md text-primary hover:text-turquesa-hover font-semibold transition-colors"
                  >
                    Instagram: @fumigacionesjg2015
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
