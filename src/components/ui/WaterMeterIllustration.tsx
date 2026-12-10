import React from 'react';

interface WaterMeterIllustrationProps {
  modelId: string;
  className?: string;
}

/**
 * Technical schematic artwork for the Kamstrup flowIQ® ultrasonic meter lineup,
 * drawn in VDOIT's violet/ink palette so product visuals stay crisp at any DPI.
 */
export const WaterMeterIllustration: React.FC<WaterMeterIllustrationProps> = ({
  modelId,
  className = '',
}) => {
  const isFlanged = modelId === 'flowiq-3200' || modelId === 'flowiq-4200';
  const isLarge = modelId === 'flowiq-4200';

  return (
    <svg
      viewBox="0 0 280 140"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient id={`wm-bg-${modelId}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f5f1ff" />
          <stop offset="100%" stopColor="#ebe3ff" />
        </linearGradient>
      </defs>

      <rect width="280" height="140" rx="20" fill={`url(#wm-bg-${modelId})`} />

      {/* Subtle ultrasonic wave arcs */}
      <path
        d="M44 70c10-16 26-16 36 0"
        stroke="#bfa1ff"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <path
        d="M200 70c10 16 26 16 36 0"
        stroke="#bfa1ff"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />

      {/* Pipe body */}
      <rect
        x="38"
        y={isLarge ? 50 : 56}
        width="204"
        height={isLarge ? 40 : 28}
        rx="6"
        fill="#ffffff"
        stroke="#0d0b1a"
        strokeWidth="1.75"
      />

      {/* End fittings: threaded vs flanged */}
      {isFlanged ? (
        <>
          <rect x="30" y="40" width="12" height="60" rx="3" fill="#d9c9ff" stroke="#0d0b1a" strokeWidth="1.75" />
          <rect x="238" y="40" width="12" height="60" rx="3" fill="#d9c9ff" stroke="#0d0b1a" strokeWidth="1.75" />
          {isLarge && (
            <>
              <circle cx="36" cy="48" r="2" fill="#0d0b1a" />
              <circle cx="36" cy="92" r="2" fill="#0d0b1a" />
              <circle cx="244" cy="48" r="2" fill="#0d0b1a" />
              <circle cx="244" cy="92" r="2" fill="#0d0b1a" />
            </>
          )}
        </>
      ) : (
        <>
          <rect x="30" y="52" width="12" height="36" rx="2" fill="#d9c9ff" stroke="#0d0b1a" strokeWidth="1.75" />
          <rect x="238" y="52" width="12" height="36" rx="2" fill="#d9c9ff" stroke="#0d0b1a" strokeWidth="1.75" />
        </>
      )}

      {/* Ultrasonic flow direction indicator */}
      <path
        d="M62 70h26m-5-4 5 4-5 4"
        stroke="#5a18f0"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M192 70h26m-5-4 5 4-5 4"
        stroke="#5a18f0"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Smart register housing */}
      <rect
        x="104"
        y="30"
        width="72"
        height="80"
        rx="16"
        fill="#0d0b1a"
      />
      <rect
        x="112"
        y="40"
        width="56"
        height="34"
        rx="6"
        fill="#f5f1ff"
      />

      {/* Digital LCD readout lines */}
      <rect x="118" y="48" width="30" height="5" rx="2.5" fill="#5a18f0" />
      <rect x="118" y="58" width="42" height="4" rx="2" fill="#9b6bff" />
      <circle cx="158" cy="50" r="3" fill="#5a18f0" />

      {/* Acoustic / wireless signal badge on register */}
      <circle cx="140" cy="92" r="10" fill="#5a18f0" fillOpacity="0.22" />
      <circle cx="140" cy="92" r="4" fill="#bfa1ff" />
      <path
        d="M128 84c6-5 18-5 24 0"
        stroke="#bfa1ff"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};
