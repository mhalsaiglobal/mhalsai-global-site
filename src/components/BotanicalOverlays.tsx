/**
 * Inline SVG botanical & turmeric cutout overlays anchored to outer page margins.
 * Strictly pointer-events: none and GPU-composited transform targets via data-parallax.
 */

export function TurmericRhizomeCutout({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle cx="92" cy="96" r="64" fill="#D4AF37" fillOpacity="0.09" />
      <g transform="rotate(-18 90 90)">
        <path
          d="M28 96C26 84 42 74 64 72C78 70 84 54 96 46C106 39 118 46 114 59C112 66 106 72 104 78C122 76 144 82 154 94C162 103 156 118 140 120C124 122 106 118 94 118C88 128 84 142 72 146C61 149 52 138 56 126C58 120 62 115 62 112C44 112 30 107 28 96Z"
          fill="#C9982E"
          fillOpacity="0.22"
          stroke="#9B7218"
          strokeOpacity="0.32"
          strokeWidth="1.6"
        />
        <path d="M52 78C56 88 56 100 52 109" stroke="#8C6212" strokeOpacity="0.34" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M74 73C79 86 79 102 74 113" stroke="#8C6212" strokeOpacity="0.34" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M98 76C103 88 103 105 97 116" stroke="#8C6212" strokeOpacity="0.34" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M122 80C126 91 126 106 120 117" stroke="#8C6212" strokeOpacity="0.34" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M140 86C143 96 142 107 137 116" stroke="#8C6212" strokeOpacity="0.34" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M89 56C95 62 102 64 109 62" stroke="#8C6212" strokeOpacity="0.3" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M60 129C67 128 74 130 79 135" stroke="#8C6212" strokeOpacity="0.3" strokeWidth="1.3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function SlicedTurmericCutout({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle cx="88" cy="88" r="68" fill="#E3B330" fillOpacity="0.1" />
      <circle cx="118" cy="116" r="34" fill="#D4AF37" fillOpacity="0.14" />
      <g transform="translate(22 30) rotate(14 68 60)">
        <circle cx="56" cy="56" r="32" fill="#B68420" fillOpacity="0.28" stroke="#8C6212" strokeOpacity="0.35" strokeWidth="1.6" />
        <circle cx="56" cy="56" r="26" fill="#E59A1A" fillOpacity="0.36" />
        <circle cx="56" cy="56" r="17" fill="#F0B83A" fillOpacity="0.42" stroke="#B46E10" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="3 3" />
      </g>
      <g transform="translate(72 78) rotate(-12 36 36)">
        <circle cx="34" cy="34" r="24" fill="#B68420" fillOpacity="0.24" stroke="#8C6212" strokeOpacity="0.32" strokeWidth="1.4" />
        <circle cx="34" cy="34" r="19" fill="#E89D1C" fillOpacity="0.32" />
        <circle cx="34" cy="34" r="11" fill="#F2BE46" fillOpacity="0.38" />
      </g>
      <path d="M22 130C34 114 50 112 60 120C48 134 34 140 22 130Z" fill="#2E6B40" fillOpacity="0.22" />
    </svg>
  );
}

export function TurmericLeafCloudCutout({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <ellipse cx="98" cy="116" rx="64" ry="52" fill="#D4AF37" fillOpacity="0.1" />
      <path
        d="M150 28C96 34 52 74 36 138C88 128 134 86 150 28Z"
        fill="#2E6B40"
        fillOpacity="0.22"
        stroke="#235431"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />
      <path d="M148 31L39 136" stroke="#235431" strokeOpacity="0.3" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M116 62L92 52M100 78L72 72M84 96L58 94M116 62L124 84M98 80L106 102" stroke="#235431" strokeOpacity="0.2" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M162 114C122 112 88 136 74 176C116 174 148 150 162 114Z"
        fill="#2E6B40"
        fillOpacity="0.17"
        stroke="#235431"
        strokeOpacity="0.22"
        strokeWidth="1.3"
      />
      <circle cx="52" cy="158" r="3" fill="#D4AF37" fillOpacity="0.38" />
      <circle cx="64" cy="168" r="2.2" fill="#D4AF37" fillOpacity="0.34" />
      <circle cx="44" cy="146" r="1.8" fill="#C98A1A" fillOpacity="0.32" />
    </svg>
  );
}
