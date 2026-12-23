import { useEffect, useRef, useState, type ReactNode } from 'react';

/* -------------------------------------------------------------------------- */
/* 1. NinjaMask — Interactive shinobi hood & menpo with cursor-tracking eyes  */
/* -------------------------------------------------------------------------- */
export interface NinjaMaskProps {
  size?: number;
  stealth?: boolean;
  onToggle?: (stealth: boolean) => void;
  emblem?: string;
  className?: string;
}

export function NinjaMask({
  size = 160,
  stealth: controlledStealth,
  onToggle,
  emblem = '忍',
  className = '',
}: NinjaMaskProps) {
  const [internalStealth, setInternalStealth] = useState(false);
  const isStealth = controlledStealth ?? internalStealth;
  const containerRef = useRef<HTMLButtonElement>(null);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onMove = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 260));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 260));
      setGaze({ x: dx * 3.8, y: dy * 2.2 });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const toggle = () => {
    const next = !isStealth;
    setInternalStealth(next);
    onToggle?.(next);
  };

  return (
    <button
      ref={containerRef}
      type="button"
      onClick={toggle}
      className={`kage-ninja-mask${isStealth ? ' is-stealth' : ''} ${className}`}
      aria-pressed={isStealth}
      aria-label={isStealth ? 'Deactivate ninja stealth mode' : 'Activate ninja stealth mode'}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 180 180" fill="none" className="ninja-mask-svg" aria-hidden="true">
        <defs>
          <radialGradient id="maskAura" cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor={isStealth ? '#B98F88' : '#E8D8CE'} stopOpacity={isStealth ? '0.45' : '0.35'} />
            <stop offset="100%" stopColor="#3B2F2A" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hoodGrad" x1="20%" y1="10%" x2="80%" y2="95%">
            <stop offset="0%" stopColor="#52423B" />
            <stop offset="55%" stopColor="#3B2F2A" />
            <stop offset="100%" stopColor="#271E1B" />
          </linearGradient>
          <linearGradient id="plateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8D8CE" />
            <stop offset="50%" stopColor="#B98F88" />
            <stop offset="100%" stopColor="#7A6258" />
          </linearGradient>
        </defs>

        {/* Subtle aura ring */}
        <circle cx="90" cy="92" r="78" fill="url(#maskAura)" />

        {/* Flowing headband tails */}
        <path
          className="mask-ribbon-left"
          d="M36 72 C18 78, 12 96, 16 116 C22 106, 30 98, 42 94 Z"
          fill="#7A6258"
        />
        <path
          className="mask-ribbon-right"
          d="M144 72 C162 78, 168 96, 164 116 C158 106, 150 98, 138 94 Z"
          fill="#7A6258"
        />

        {/* Shinobi hood silhouette */}
        <path
          d="M90 22 C54 22, 34 48, 34 86 C34 128, 56 156, 90 160 C124 156, 146 128, 146 86 C146 48, 126 22, 90 22 Z"
          fill="url(#hoodGrad)"
          stroke="#7A6258"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />

        {/* Headband cloth */}
        <path d="M35 66 Q90 54 145 66 L146 79 Q90 68 34 79 Z" fill="#7A6258" />

        {/* Metal forehead plate */}
        <rect
          x="63"
          y="55"
          width="54"
          height="20"
          rx="4"
          fill="url(#plateGrad)"
          stroke="#3B2F2A"
          strokeWidth="1.2"
        />
        <circle cx="69" cy="65" r="1.8" fill="#3B2F2A" />
        <circle cx="111" cy="65" r="1.8" fill="#3B2F2A" />
        <text
          x="90"
          y="69.5"
          textAnchor="middle"
          fill="#3B2F2A"
          fontSize="12"
          fontFamily="serif"
          fontWeight="700"
        >
          {emblem}
        </text>

        {/* Eye opening */}
        <path
          d="M46 88 Q90 79 134 88 Q131 107 90 105 Q49 107 46 88 Z"
          fill={isStealth ? '#2A201C' : '#E8D8CE'}
          stroke="#3B2F2A"
          strokeWidth="1.5"
        />

        {/* Left & Right Eyes (track pointer) */}
        <g transform={`translate(${gaze.x.toFixed(2)}, ${gaze.y.toFixed(2)})`}>
          <path
            d="M55 93 Q68 86 81 94 Q68 100 55 93 Z"
            fill={isStealth ? '#B98F88' : '#3B2F2A'}
            className="mask-eye"
          />
          <circle cx="68" cy="93.5" r={isStealth ? 2.8 : 2.2} fill="#FBF7F4" />
          <path
            d="M125 93 Q112 86 99 94 Q112 100 125 93 Z"
            fill={isStealth ? '#B98F88' : '#3B2F2A'}
            className="mask-eye"
          />
          <circle cx="112" cy="93.5" r={isStealth ? 2.8 : 2.2} fill="#FBF7F4" />
        </g>

        {/* Lower menpo face wrap */}
        <path
          d="M40 103 Q90 112 140 103 C138 134, 118 154, 90 158 C62 154, 42 134, 40 103 Z"
          fill="#3B2F2A"
          stroke="#7A6258"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
        {/* Menpo woven folds */}
        <path d="M52 117 Q90 125 128 117" stroke="#7A6258" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M58 130 Q90 138 122 130" stroke="#7A6258" strokeOpacity="0.45" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M68 143 Q90 149 112 143" stroke="#B98F88" strokeOpacity="0.4" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <span className="ninja-mask-badge">{isStealth ? 'STEALTH ON' : 'CLICK TO VEIL'}</span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Shuriken — Physics-spun throwing star (hover spin + click throw impulse) */
/* -------------------------------------------------------------------------- */
export interface ShurikenProps {
  size?: number;
  points?: 4 | 6;
  className?: string;
  onSpin?: (spins: number) => void;
}

export function Shuriken({ size = 128, points = 4, className = '', onSpin }: ShurikenProps) {
  const starRef = useRef<SVGSVGElement>(null);
  const stateRef = useRef({ angle: 0, velocity: 0.35, hovered: false, throws: 0 });
  const [throwCount, setThrowCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const tick = () => {
      const s = stateRef.current;
      const targetIdle = s.hovered ? 3.2 : 0.35;
      s.velocity += (targetIdle - s.velocity) * 0.035;
      s.angle = (s.angle + s.velocity) % 360;
      if (starRef.current) {
        starRef.current.style.transform = `rotate(${s.angle.toFixed(2)}deg)`;
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const handleThrow = () => {
    stateRef.current.velocity = Math.min(34, stateRef.current.velocity + 20);
    stateRef.current.throws += 1;
    setThrowCount(stateRef.current.throws);
    onSpin?.(stateRef.current.throws);
  };

  return (
    <button
      type="button"
      className={`kage-shuriken ${className}`}
      onClick={handleThrow}
      onPointerEnter={() => { stateRef.current.hovered = true; }}
      onPointerLeave={() => { stateRef.current.hovered = false; }}
      aria-label="Spin shuriken"
      style={{ width: size, height: size }}
    >
      <svg ref={starRef} viewBox="0 0 120 120" fill="none" className="shuriken-svg" aria-hidden="true">
        <defs>
          <linearGradient id="bladeMetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6D574E" />
            <stop offset="45%" stopColor="#3B2F2A" />
            <stop offset="100%" stopColor="#261D1A" />
          </linearGradient>
          <linearGradient id="bladeEdge" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FBF7F4" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#B98F88" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {points === 4 ? (
          <g>
            {[0, 90, 180, 270].map((rot) => (
              <g key={rot} transform={`rotate(${rot} 60 60)`}>
                <path d="M60 6 L73 45 L60 60 L50 47 Z" fill="url(#bladeMetal)" />
                <path d="M60 6 L73 45 L60 56 Z" fill="url(#bladeEdge)" fillOpacity="0.24" />
                <path d="M60 12 L60 44" stroke="#E8D8CE" strokeOpacity="0.45" strokeWidth="1" />
              </g>
            ))}
          </g>
        ) : (
          <g>
            {[0, 60, 120, 180, 240, 300].map((rot) => (
              <g key={rot} transform={`rotate(${rot} 60 60)`}>
                <path d="M60 8 L70 46 L60 60 L52 48 Z" fill="url(#bladeMetal)" />
                <path d="M60 8 L70 46 L60 55 Z" fill="url(#bladeEdge)" fillOpacity="0.22" />
              </g>
            ))}
          </g>
        )}

        {/* Center forged ring */}
        <circle cx="60" cy="60" r="14" fill="#3B2F2A" stroke="#B98F88" strokeWidth="2" />
        <circle cx="60" cy="60" r="7.5" fill="#FBF7F4" stroke="#7A6258" strokeWidth="1.5" />
      </svg>
      <span className="shuriken-hint">
        {throwCount > 0 ? `${throwCount}× SPUN` : 'CLICK TO SPIN'}
      </span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Katana — Interactive blade unsheathe & ink slash                        */
/* -------------------------------------------------------------------------- */
export interface KatanaProps {
  label?: string;
  className?: string;
}

export function Katana({ label = 'Click to unsheathe', className = '' }: KatanaProps) {
  const [drawn, setDrawn] = useState(false);

  return (
    <button
      type="button"
      className={`kage-katana${drawn ? ' is-drawn' : ''} ${className}`}
      onClick={() => setDrawn((prev) => !prev)}
      aria-pressed={drawn}
      aria-label={drawn ? 'Sheathe katana' : 'Unsheathe katana'}
    >
      <div className="katana-stage" aria-hidden="true">
        {/* Ink slash arc that appears when drawn */}
        <svg viewBox="0 0 360 110" fill="none" className="katana-svg">
          <defs>
            <linearGradient id="katanaBlade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E8D8CE" />
              <stop offset="48%" stopColor="#FBF7F4" />
              <stop offset="85%" stopColor="#D7C4BA" />
              <stop offset="100%" stopColor="#B98F88" />
            </linearGradient>
            <linearGradient id="sayaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4A3B35" />
              <stop offset="100%" stopColor="#2B211D" />
            </linearGradient>
          </defs>

          {/* Slash gleam trail */}
          <path
            className="katana-slash-arc"
            d="M36 86 Q180 18 334 38"
            stroke="#B98F88"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Blade + Hilt group (slides right when drawn) */}
          <g className="katana-blade-group">
            {/* Curved steel blade */}
            <path
              d="M112 52 Q225 48 318 40 L332 45 Q232 58 112 60 Z"
              fill="url(#katanaBlade)"
              stroke="#7A6258"
              strokeWidth="0.9"
            />
            {/* Hamon wave temper line */}
            <path
              d="M118 57 Q142 54 166 56 Q190 52 214 54 Q242 49 270 50 Q296 45 322 44"
              stroke="#B98F88"
              strokeOpacity="0.65"
              strokeWidth="1"
              fill="none"
            />
            {/* Habaki brass/rose collar */}
            <rect x="103" y="51" width="10" height="10" rx="1" fill="#B98F88" />
            {/* Tsuba (handguard) */}
            <ellipse cx="101" cy="56" rx="4.5" ry="15" fill="#3B2F2A" stroke="#B98F88" strokeWidth="1.5" />
            {/* Tsuka (wrapped hilt) */}
            <rect x="30" y="50.5" width="70" height="11" rx="2.5" fill="#3B2F2A" />
            {/* Diamond tsuka-ito wrap */}
            {[38, 49, 60, 71, 82, 92].map((x) => (
              <path
                key={x}
                d={`M${x} 51 L${x + 5} 56 L${x} 61 L${x - 5} 56 Z`}
                fill="#B98F88"
                fillOpacity="0.72"
              />
            ))}
            {/* Kashira pommel */}
            <rect x="26" y="50" width="6" height="12" rx="2" fill="#7A6258" />
          </g>

          {/* Saya (scabbard) slides left when drawn */}
          <g className="katana-saya-group">
            <path
              d="M110 49 Q225 46 336 37 C341 37 343 44 338 47 Q228 60 110 63 Z"
              fill="url(#sayaGrad)"
              stroke="#7A6258"
              strokeWidth="1.1"
            />
            {/* Sageo decorative cord */}
            <rect x="148" y="48.5" width="16" height="14" rx="2" fill="#B98F88" />
            <path d="M156 62 C154 73, 165 76, 174 72" stroke="#B98F88" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </g>
        </svg>
      </div>
      <span className="katana-caption">{drawn ? 'BLADE DRAWN · CLICK TO SHEATHE' : label}</span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. BrushStroke — Animated Sumi-e ink calligraphy strokes & Enso circle     */
/* -------------------------------------------------------------------------- */
export interface BrushStrokeProps {
  variant?: 'slash' | 'underline' | 'enso';
  color?: string;
  interactive?: boolean;
  className?: string;
  children?: ReactNode;
}

export function BrushStroke({
  variant = 'enso',
  color = 'currentColor',
  interactive = true,
  className = '',
  children,
}: BrushStrokeProps) {
  const [strokeKey, setStrokeKey] = useState(0);

  const replay = () => {
    if (interactive) setStrokeKey((k) => k + 1);
  };

  if (variant === 'underline') {
    return (
      <span
        className={`kage-brush kage-brush-underline ${className}`}
        onClick={replay}
        role={interactive ? 'button' : undefined}
        tabIndex={interactive ? 0 : undefined}
        onKeyDown={(e) => { if (interactive && (e.key === 'Enter' || e.key === ' ')) replay(); }}
      >
        {children}
        <svg key={strokeKey} viewBox="0 0 240 22" fill="none" className="brush-svg" aria-hidden="true">
          <path
            className="brush-path"
            d="M6 15 C58 7, 134 5, 232 12"
            stroke={color}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            className="brush-path brush-path-thin"
            d="M24 18 C92 14, 168 12, 224 16"
            stroke={color}
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  }

  if (variant === 'slash') {
    return (
      <div
        className={`kage-brush kage-brush-slash ${className}`}
        onClick={replay}
        role={interactive ? 'button' : undefined}
        tabIndex={interactive ? 0 : undefined}
        onKeyDown={(e) => { if (interactive && (e.key === 'Enter' || e.key === ' ')) replay(); }}
        aria-label={interactive ? 'Replay sumi-e brush stroke' : undefined}
      >
        <svg key={strokeKey} viewBox="0 0 280 70" fill="none" className="brush-svg" aria-hidden="true">
          <path
            className="brush-path"
            d="M14 54 C74 34, 152 20, 266 14"
            stroke={color}
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            className="brush-path brush-path-thin"
            d="M38 60 C108 42, 184 30, 258 24"
            stroke="#B98F88"
            strokeOpacity="0.65"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  // Enso (Zen ink circle)
  return (
    <button
      type="button"
      className={`kage-brush kage-brush-enso ${className}`}
      onClick={replay}
      aria-label="Repaint Zen Enso brush circle"
    >
      <svg key={strokeKey} viewBox="0 0 150 150" fill="none" className="brush-svg" aria-hidden="true">
        <path
          className="brush-path brush-enso-main"
          d="M95 23 C122 35, 134 68, 122 98 C109 128, 72 138, 44 122 C18 106, 14 66, 33 41 C48 22, 74 16, 88 21"
          stroke={color}
          strokeWidth="10.5"
          strokeLinecap="round"
        />
        <path
          className="brush-path brush-enso-dry"
          d="M101 27 C124 41, 133 72, 120 100 C106 126, 70 135, 44 119"
          stroke="#B98F88"
          strokeOpacity="0.55"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="16 10 42 8"
        />
      </svg>
      <span className="enso-center">{children ?? '禅'}</span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. ToriiGate — Traditional shrine gate with interactive mist & lantern glow */
/* -------------------------------------------------------------------------- */
export interface ToriiGateProps {
  title?: string;
  className?: string;
}

export function ToriiGate({ title = 'Click to awaken shrine mist', className = '' }: ToriiGateProps) {
  const [lit, setLit] = useState(true);

  return (
    <button
      type="button"
      className={`kage-torii${lit ? ' is-lit' : ''} ${className}`}
      onClick={() => setLit((prev) => !prev)}
      aria-pressed={lit}
      aria-label={lit ? 'Dim torii shrine glow' : 'Illuminate torii shrine'}
    >
      <svg viewBox="0 0 240 190" fill="none" className="torii-svg" aria-hidden="true">
        <defs>
          <radialGradient id="toriiSun" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#B98F88" stopOpacity={lit ? '0.68' : '0.18'} />
            <stop offset="65%" stopColor="#E8D8CE" stopOpacity={lit ? '0.32' : '0.08'} />
            <stop offset="100%" stopColor="#FBF7F4" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sun / Moon disc behind gate */}
        <circle cx="120" cy="84" r="56" fill="url(#toriiSun)" className="torii-sun" />

        {/* Pillars (Hashira) */}
        <path d="M68 58 L61 174 L75 174 L80 58 Z" fill="#3B2F2A" />
        <path d="M172 58 L179 174 L165 174 L160 58 Z" fill="#3B2F2A" />
        {/* Pillar stone bases (Nemaki) */}
        <rect x="57" y="160" width="22" height="16" rx="2" fill="#2A201C" />
        <rect x="161" y="160" width="22" height="16" rx="2" fill="#2A201C" />

        {/* Lower tie beam (Nuki) */}
        <rect x="38" y="76" width="164" height="11" rx="2" fill="#B98F88" />
        <rect x="38" y="83" width="164" height="4" fill="#7A6258" fillOpacity="0.45" />

        {/* Center tablet (Gakuzuka) */}
        <rect x="109" y="54" width="22" height="28" rx="2" fill="#3B2F2A" stroke="#E8D8CE" strokeWidth="1" />
        <text x="120" y="73" textAnchor="middle" fill="#FBF7F4" fontSize="13" fontFamily="serif">影</text>

        {/* Top curved lintel (Kasagi) */}
        <path
          d="M22 44 Q120 62 218 44 L212 58 Q120 71 28 58 Z"
          fill="#3B2F2A"
        />
        <path
          d="M28 55 Q120 68 212 55 L208 62 Q120 74 32 62 Z"
          fill="#B98F88"
        />

        {/* Shimenawa rope & paper shide */}
        <path d="M77 87 Q120 100 163 87" stroke="#E8D8CE" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {[94, 120, 146].map((x) => (
          <path
            key={x}
            d={`M${x} 93 L${x - 4} 102 L${x + 2} 105 L${x - 2} 114`}
            stroke="#FBF7F4"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}

        {/* Soft mist bands */}
        <ellipse className="torii-mist" cx="120" cy="172" rx="95" ry="12" fill="#E8D8CE" fillOpacity={lit ? '0.65' : '0.3'} />
      </svg>
      <span className="torii-caption">{lit ? 'SHRINE LIT · CLICK TO DIM' : title}</span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. PaperLantern — Swaying Japanese chochin lantern with click flame toggle */
/* -------------------------------------------------------------------------- */
export interface PaperLanternProps {
  kanji?: string;
  initialLit?: boolean;
  size?: number;
  className?: string;
}

export function PaperLantern({
  kanji = '影',
  initialLit = true,
  size = 120,
  className = '',
}: PaperLanternProps) {
  const [lit, setLit] = useState(initialLit);
  const [nudge, setNudge] = useState(false);

  const handleClick = () => {
    setLit((prev) => !prev);
    setNudge(true);
    window.setTimeout(() => setNudge(false), 900);
  };

  return (
    <button
      type="button"
      className={`kage-lantern${lit ? ' is-lit' : ''}${nudge ? ' is-nudged' : ''} ${className}`}
      onClick={handleClick}
      aria-pressed={lit}
      aria-label={lit ? 'Extinguish paper lantern' : 'Light paper lantern'}
      style={{ width: size }}
    >
      <svg viewBox="0 0 110 176" fill="none" className="lantern-svg" aria-hidden="true">
        <defs>
          <radialGradient id="lanternGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FBF7F4" />
            <stop offset="52%" stopColor="#E8D8CE" />
            <stop offset="100%" stopColor="#B98F88" />
          </radialGradient>
          <radialGradient id="lanternAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B98F88" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#B98F88" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Hanging cord */}
        <line x1="55" y1="0" x2="55" y2="28" stroke="#7A6258" strokeWidth="2" />
        <circle cx="55" cy="28" r="3.5" fill="#3B2F2A" />

        {/* Ambient glow when lit */}
        {lit && <circle cx="55" cy="84" r="52" fill="url(#lanternAura)" className="lantern-aura" />}

        {/* Top wooden cap */}
        <rect x="34" y="30" width="42" height="10" rx="3" fill="#3B2F2A" />

        {/* Chochin paper body */}
        <path
          d="M36 40 C16 56, 16 112, 36 128 L74 128 C94 112, 94 56, 74 40 Z"
          fill={lit ? 'url(#lanternGlow)' : '#E8D8CE'}
          stroke="#7A6258"
          strokeWidth="1.4"
        />

        {/* Horizontal bamboo ribs */}
        {[56, 74, 92, 110].map((y) => (
          <path
            key={y}
            d={`M22 ${y} Q55 ${y + 6} 88 ${y}`}
            stroke="#7A6258"
            strokeOpacity="0.32"
            strokeWidth="1"
            fill="none"
          />
        ))}

        {/* Kanji calligraphy on lantern */}
        <text
          x="55"
          y="96"
          textAnchor="middle"
          fill="#3B2F2A"
          fontSize="30"
          fontFamily="serif"
          fontWeight="600"
        >
          {kanji}
        </text>

        {/* Bottom wooden cap */}
        <rect x="36" y="128" width="38" height="9" rx="3" fill="#3B2F2A" />

        {/* Tassel */}
        <line x1="55" y1="137" x2="55" y2="165" stroke="#B98F88" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="51" y1="142" x2="49" y2="161" stroke="#7A6258" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="59" y1="142" x2="61" y2="161" stroke="#7A6258" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span className="lantern-caption">{lit ? 'LIT · CLICK TO DIM' : 'UNLIT · CLICK TO LIGHT'}</span>
    </button>
  );
}
