import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'pest_control',
  fallbackLabel,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-sm bg-gradient-to-br from-turquesa-suave via-surface-subtle to-verde-institucional-suave text-secondary p-lg text-center ${className}`}
      >
        <span className="material-symbols-outlined text-4xl text-primary" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-title text-body-sm font-semibold text-on-surface-muted max-w-xs">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
