import { useState, type HTMLAttributes, type ReactNode } from 'react';

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  tone?: 'milk' | 'oat' | 'espresso';
}

/* -------------------------------------------------------------------------- */
/* 1. SeigaihaPattern — Traditional concentric ocean wave background          */
/* -------------------------------------------------------------------------- */
export function SeigaihaPattern({ children, tone = 'milk', className = '', ...props }: SurfaceProps) {
  return (
    <div className={`jp-surface jp-seigaiha tone-${tone} ${className}`} {...props}>
      <div className="jp-surface-content">{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. AsanohaPattern — Traditional geometric hemp-leaf background             */
/* -------------------------------------------------------------------------- */
export function AsanohaPattern({ children, tone = 'oat', className = '', ...props }: SurfaceProps) {
  return (
    <div className={`jp-surface jp-asanoha tone-${tone} ${className}`} {...props}>
      <div className="jp-surface-content">{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. ShojiTexture — Translucent wooden lattice screen with soft paper light  */
/* -------------------------------------------------------------------------- */
export function ShojiTexture({ children, tone = 'milk', className = '', ...props }: SurfaceProps) {
  return (
    <div className={`jp-surface jp-shoji tone-${tone} ${className}`} {...props}>
      <span className="shoji-shadow" aria-hidden="true" />
      <div className="jp-surface-content">{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. SumiEPainting — Layered ink-wash mountains, mist & bamboo silhouette    */
/* -------------------------------------------------------------------------- */
export function SumiEPainting({ children, tone = 'milk', className = '', ...props }: SurfaceProps) {
  return (
    <div className={`jp-surface jp-sumie tone-${tone} ${className}`} {...props}>
      <svg
        className="sumie-backdrop"
        viewBox="0 0 800 380"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sumieSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBF7F4" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#E8D8CE" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#D9C3B8" stopOpacity="0.85" />
          </linearGradient>
          <radialGradient id="sumieSun" cx="76%" cy="28%" r="28%">
            <stop offset="0%" stopColor="#B98F88" stopOpacity="0.58" />
            <stop offset="55%" stopColor="#B98F88" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FBF7F4" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="mountFar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7A6258" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#E8D8CE" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="mountMid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7A6258" stopOpacity="0.56" />
            <stop offset="100%" stopColor="#3B2F2A" stopOpacity="0.14" />
          </linearGradient>
          <linearGradient id="mountNear" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B2F2A" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#3B2F2A" stopOpacity="0.94" />
          </linearGradient>
        </defs>

        <rect width="800" height="380" fill="url(#sumieSky)" />
        <circle cx="608" cy="108" r="96" fill="url(#sumieSun)" />

        {/* Distant ink-wash peaks */}
        <path
          d="M-20 260 Q90 155 210 215 T460 175 T710 220 L820 190 L820 380 L-20 380 Z"
          fill="url(#mountFar)"
        />
        {/* Mid-ground ridge */}
        <path
          d="M-20 290 Q130 205 265 255 T545 215 T820 275 L820 380 L-20 380 Z"
          fill="url(#mountMid)"
        />
        {/* Foreground sumi-ink mountain & valley mist */}
        <path
          d="M-20 330 Q170 250 340 318 T670 288 L820 322 L820 380 L-20 380 Z"
          fill="url(#mountNear)"
        />

        {/* Delicate ink bamboo stalks on right */}
        <g stroke="#3B2F2A" strokeOpacity="0.72" strokeLinecap="round">
          <path d="M680 380 Q686 270 676 140" strokeWidth="4.5" />
          <path d="M718 380 Q710 280 726 170" strokeWidth="3" />
          <path d="M678 210 Q644 196 626 205" strokeWidth="2" />
          <path d="M681 178 Q715 162 736 172" strokeWidth="1.8" />
          <path d="M717 248 Q748 232 768 242" strokeWidth="1.8" />
        </g>
      </svg>
      <div className="jp-surface-content">{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. HankoStamp — Traditional carved Japanese personal seal stamp            */
/* -------------------------------------------------------------------------- */
export interface HankoStampProps {
  kanji?: string;
  label?: string;
  shape?: 'square' | 'circle';
  size?: 'small' | 'medium' | 'large';
  interactive?: boolean;
  className?: string;
}

export function HankoStamp({
  kanji = '影印',
  label,
  shape = 'square',
  size = 'medium',
  interactive = true,
  className = '',
}: HankoStampProps) {
  const [stamping, setStamping] = useState(false);
  const [impressions, setImpressions] = useState(0);

  const press = () => {
    if (!interactive) return;
    setStamping(true);
    setImpressions((n) => n + 1);
    window.setTimeout(() => setStamping(false), 380);
  };

  return (
    <button
      type="button"
      onClick={press}
      className={`jp-hanko hanko-${shape} hanko-${size}${stamping ? ' is-stamping' : ''} ${className}`}
      aria-label={`Press Hanko stamp ${kanji}`}
    >
      <span className="hanko-seal" aria-hidden="true">
        <span className="hanko-kanji">{kanji}</span>
      </span>
      {label && (
        <span className="hanko-label">
          {label}
          {impressions > 0 ? ` · ${impressions}` : ''}
        </span>
      )}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. WashiPaper — Handmade mulberry paper texture with organic fibers        */
/* -------------------------------------------------------------------------- */
export function WashiPaper({ children, tone = 'milk', className = '', ...props }: SurfaceProps) {
  return (
    <div className={`jp-surface jp-washi tone-${tone} ${className}`} {...props}>
      <div className="jp-surface-content">{children}</div>
    </div>
  );
}
