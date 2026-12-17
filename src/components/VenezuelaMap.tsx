interface VenezuelaMapProps {
  variant?: 'compact' | 'full';
  selectedCity?: 'barquisimeto' | 'caracas' | null;
  onSelectCity?: (city: 'barquisimeto' | 'caracas') => void;
}

export function VenezuelaMap({
  variant = 'compact',
  selectedCity = null,
  onSelectCity,
}: VenezuelaMapProps) {
  if (variant === 'full') {
    const isBqto = selectedCity === 'barquisimeto';
    const isCcs = selectedCity === 'caracas';

    return (
      <svg
        viewBox="0 0 760 440"
        className="w-full max-w-3xl h-auto"
        role="img"
        aria-label="Mapa amplio de Venezuela con cobertura en Barquisimeto y Caracas"
      >
        {/* Cuadrícula sutil */}
        <line x1="60" y1="110" x2="700" y2="110" stroke="#E9EFEC" strokeWidth="1" />
        <line x1="60" y1="220" x2="700" y2="220" stroke="#E9EFEC" strokeWidth="1" />
        <line x1="60" y1="330" x2="700" y2="330" stroke="#E9EFEC" strokeWidth="1" />
        <line x1="190" y1="40" x2="190" y2="400" stroke="#E9EFEC" strokeWidth="1" />
        <line x1="380" y1="40" x2="380" y2="400" stroke="#E9EFEC" strokeWidth="1" />
        <line x1="570" y1="40" x2="570" y2="400" stroke="#E9EFEC" strokeWidth="1" />

        {/* Silueta minimalista de Venezuela */}
        <path
          d="M120,126 L166,80 L218,88 L248,54 L310,76 L390,74 L472,84 L548,90 L618,116 L644,160 L628,208 L658,248 L604,292 L544,322 L510,388 L460,418 L400,424 L354,376 L310,322 L238,304 L176,278 L132,220 L102,168 Z"
          fill="#F7F9F8"
          stroke="#D7DEDA"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Conexión entre ciudades */}
        <path
          d="M254,126 Q330,104 398,108"
          fill="none"
          stroke="#326B58"
          strokeWidth="2"
          strokeDasharray="5 5"
        />

        {/* Marcador Barquisimeto */}
        <g
          className={onSelectCity ? 'cursor-pointer' : undefined}
          onClick={() => onSelectCity?.('barquisimeto')}
          role={onSelectCity ? 'button' : undefined}
          tabIndex={onSelectCity ? 0 : undefined}
          aria-label="Seleccionar Barquisimeto, Lara"
          onKeyDown={(e) => {
            if (onSelectCity && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onSelectCity('barquisimeto');
            }
          }}
        >
          <circle
            cx="254"
            cy="126"
            r={isBqto ? 25 : 20}
            fill="#E7F5F5"
            stroke={isBqto ? '#00696B' : 'none'}
            strokeWidth={isBqto ? 2 : 0}
          />
          <circle cx="254" cy="126" r="8" fill="#078F91" />
          <text
            x="254"
            y="164"
            textAnchor="middle"
            fill="#171A19"
            fontFamily="Manrope, sans-serif"
            fontSize="14"
            fontWeight="700"
          >
            BARQUISIMETO
          </text>
          <text
            x="254"
            y="182"
            textAnchor="middle"
            fill="#303936"
            fontFamily="Inter, sans-serif"
            fontSize="12"
          >
            Lara, Venezuela
          </text>
        </g>

        {/* Marcador Caracas */}
        <g
          className={onSelectCity ? 'cursor-pointer' : undefined}
          onClick={() => onSelectCity?.('caracas')}
          role={onSelectCity ? 'button' : undefined}
          tabIndex={onSelectCity ? 0 : undefined}
          aria-label="Seleccionar Caracas, Distrito Capital"
          onKeyDown={(e) => {
            if (onSelectCity && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onSelectCity('caracas');
            }
          }}
        >
          <circle
            cx="398"
            cy="108"
            r={isCcs ? 25 : 20}
            fill="#F4F9E4"
            stroke={isCcs ? '#00696B' : 'none'}
            strokeWidth={isCcs ? 2 : 0}
          />
          <circle cx="398" cy="108" r="8" fill="#078F91" />
          <text
            x="398"
            y="146"
            textAnchor="middle"
            fill="#171A19"
            fontFamily="Manrope, sans-serif"
            fontSize="14"
            fontWeight="700"
          >
            CARACAS
          </text>
          <text
            x="398"
            y="164"
            textAnchor="middle"
            fill="#303936"
            fontFamily="Inter, sans-serif"
            fontSize="12"
          >
            Distrito Capital, Venezuela
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 520 380"
      className="w-full max-w-md h-auto"
      role="img"
      aria-label="Mapa minimalista de Venezuela señalando Barquisimeto y Caracas"
    >
      {/* Silueta estilizada minimalista de Venezuela */}
      <path
        d="M78,108 L112,72 L148,78 L168,52 L212,68 L268,66 L325,74 L378,78 L428,96 L446,128 L434,162 L456,192 L418,224 L376,246 L352,294 L318,334 L274,344 L242,306 L212,262 L162,248 L118,228 L86,184 L66,142 Z"
        fill="#FFFFFF"
        stroke="#D7DEDA"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Líneas de conexión sutiles */}
      <path
        d="M168,108 Q220,94 268,94"
        fill="none"
        stroke="#326B58"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      {/* Marcador Barquisimeto */}
      <g
        className={onSelectCity ? 'cursor-pointer' : undefined}
        onClick={() => onSelectCity?.('barquisimeto')}
      >
        <circle
          cx="168"
          cy="108"
          r={selectedCity === 'barquisimeto' ? 17 : 14}
          fill="#E7F5F5"
          stroke={selectedCity === 'barquisimeto' ? '#00696B' : 'none'}
          strokeWidth={selectedCity === 'barquisimeto' ? 2 : 0}
        />
        <circle cx="168" cy="108" r="6" fill="#078F91" />
        <text
          x="168"
          y="136"
          textAnchor="middle"
          fill="#171A19"
          fontFamily="Inter, sans-serif"
          fontSize="12"
          fontWeight="600"
        >
          Barquisimeto
        </text>
      </g>
      {/* Marcador Caracas */}
      <g
        className={onSelectCity ? 'cursor-pointer' : undefined}
        onClick={() => onSelectCity?.('caracas')}
      >
        <circle
          cx="268"
          cy="94"
          r={selectedCity === 'caracas' ? 17 : 14}
          fill="#F4F9E4"
          stroke={selectedCity === 'caracas' ? '#00696B' : 'none'}
          strokeWidth={selectedCity === 'caracas' ? 2 : 0}
        />
        <circle cx="268" cy="94" r="6" fill="#078F91" />
        <text
          x="268"
          y="122"
          textAnchor="middle"
          fill="#171A19"
          fontFamily="Inter, sans-serif"
          fontSize="12"
          fontWeight="600"
        >
          Caracas
        </text>
      </g>
    </svg>
  );
}
