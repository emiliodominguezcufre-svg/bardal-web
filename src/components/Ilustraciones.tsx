// Ilustraciones SVG propias, con los colores de marca.
// Son provisionales: se sustituyen por fotos reales cuando estén disponibles.

const C = {
  oscuro: "#0E2A30",
  fondo: "#0A1D22",
  marca: "#2F7A72",
  menta: "#5CD0B6",
  suave: "#EAF3F1",
  linea: "#D3DEDD",
  sec: "#2E4A50",
};

type P = { className?: string };

export function IlustracionYate({ className }: P) {
  return (
    <svg viewBox="0 0 480 320" className={className} role="img" aria-label="Ilustración de un yate en el puerto">
      <rect width="480" height="320" fill={C.suave} />
      <circle cx="380" cy="80" r="38" fill={C.menta} opacity="0.5" />
      <rect y="220" width="480" height="100" fill={C.marca} opacity="0.25" />
      <path d="M0 236 Q60 228 120 236 T240 236 T360 236 T480 236" stroke={C.marca} strokeWidth="3" fill="none" opacity="0.5" />
      <path d="M0 262 Q60 254 120 262 T240 262 T360 262 T480 262" stroke={C.marca} strokeWidth="3" fill="none" opacity="0.35" />
      <path d="M86 212 L394 212 L360 244 L118 244 Z" fill={C.oscuro} />
      <path d="M140 212 L150 176 L316 176 L344 212 Z" fill="#fff" stroke={C.linea} strokeWidth="2" />
      <path d="M180 176 L192 150 L292 150 L304 176 Z" fill="#fff" stroke={C.linea} strokeWidth="2" />
      <rect x="160" y="186" width="150" height="12" rx="6" fill={C.sec} />
      <rect x="200" y="158" width="80" height="9" rx="4.5" fill={C.sec} />
      <line x1="244" y1="150" x2="244" y2="110" stroke={C.oscuro} strokeWidth="3" />
      <rect x="20" y="196" width="60" height="18" rx="3" fill={C.sec} />
      <rect x="30" y="170" width="40" height="28" rx="3" fill={C.marca} />
      <rect x="36" y="178" width="28" height="4" rx="2" fill={C.menta} />
    </svg>
  );
}

export function IlustracionVilla({ className }: P) {
  return (
    <svg viewBox="0 0 480 320" className={className} role="img" aria-label="Ilustración de una villa de lujo">
      <rect width="480" height="320" fill={C.suave} />
      <circle cx="96" cy="76" r="34" fill={C.menta} opacity="0.5" />
      <rect y="250" width="480" height="70" fill={C.linea} />
      <rect x="110" y="128" width="270" height="122" fill="#fff" stroke={C.linea} strokeWidth="2" />
      <rect x="96" y="116" width="298" height="16" rx="3" fill={C.oscuro} />
      <rect x="230" y="84" width="150" height="34" fill="#fff" stroke={C.linea} strokeWidth="2" />
      <rect x="222" y="74" width="166" height="12" rx="3" fill={C.oscuro} />
      <rect x="132" y="150" width="70" height="60" fill={C.marca} opacity="0.85" />
      <rect x="216" y="150" width="54" height="100" fill={C.sec} />
      <rect x="284" y="150" width="74" height="60" fill={C.marca} opacity="0.85" />
      <rect x="250" y="94" width="110" height="16" fill={C.marca} opacity="0.6" />
      <rect x="60" y="252" width="160" height="22" rx="4" fill={C.menta} opacity="0.8" />
      <path d="M418 250 L418 170" stroke={C.oscuro} strokeWidth="5" />
      <path d="M418 172 Q396 150 372 160 M418 172 Q440 148 462 158 M418 172 Q404 140 410 126 M418 172 Q436 140 446 132" stroke={C.marca} strokeWidth="8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function IlustracionEvento({ className }: P) {
  return (
    <svg viewBox="0 0 480 320" className={className} role="img" aria-label="Ilustración de un montaje para un evento">
      <rect width="480" height="320" fill={C.suave} />
      <rect y="250" width="480" height="70" fill={C.linea} />
      <path d="M70 250 L70 110 L410 110 L410 250" fill="none" stroke={C.oscuro} strokeWidth="8" />
      <rect x="62" y="96" width="356" height="18" rx="3" fill={C.oscuro} />
      <rect x="110" y="190" width="260" height="60" fill={C.marca} />
      <rect x="110" y="184" width="260" height="10" fill={C.oscuro} />
      <circle cx="130" cy="122" r="7" fill={C.menta} />
      <circle cx="200" cy="122" r="7" fill={C.menta} />
      <circle cx="280" cy="122" r="7" fill={C.menta} />
      <circle cx="350" cy="122" r="7" fill={C.menta} />
      <path d="M130 129 L110 184 L160 184 Z M350 129 L320 184 L370 184 Z" fill={C.menta} opacity="0.25" />
      <rect x="20" y="212" width="40" height="38" rx="3" fill={C.sec} />
      <rect x="420" y="212" width="40" height="38" rx="3" fill={C.sec} />
      <circle cx="40" cy="231" r="10" fill={C.oscuro} />
      <circle cx="440" cy="231" r="10" fill={C.oscuro} />
    </svg>
  );
}

export function IlustracionEmbalaje({ className }: P) {
  return (
    <svg viewBox="0 0 480 360" className={className} role="img" aria-label="Ilustración de cajas y un mueble protegidos con embalaje profesional">
      <rect width="480" height="360" rx="20" fill={C.suave} />
      <rect y="290" width="480" height="70" fill={C.linea} />
      <rect x="60" y="150" width="150" height="140" rx="6" fill="#d9c7a7" />
      <rect x="60" y="150" width="150" height="24" fill="#c9b48f" />
      <rect x="125" y="150" width="20" height="140" fill={C.menta} opacity="0.8" />
      <rect x="230" y="200" width="100" height="90" rx="6" fill="#d9c7a7" />
      <rect x="230" y="236" width="100" height="16" fill={C.menta} opacity="0.8" />
      <rect x="350" y="90" width="80" height="200" rx="14" fill={C.marca} />
      <path d="M350 130 H430 M350 170 H430 M350 210 H430 M350 250 H430" stroke={C.menta} strokeWidth="3" opacity="0.7" />
      <rect x="350" y="90" width="80" height="200" rx="14" fill="none" stroke={C.oscuro} strokeWidth="3" />
      <rect x="84" y="196" width="40" height="8" rx="4" fill={C.sec} opacity="0.6" />
      <rect x="84" y="212" width="28" height="8" rx="4" fill={C.sec} opacity="0.6" />
    </svg>
  );
}

// Furgonetas: tres ilustraciones coherentes entre sí, de perfil.
function Rueda({ x }: { x: number }) {
  return (
    <g>
      <circle cx={x} cy="232" r="22" fill={C.fondo} />
      <circle cx={x} cy="232" r="9" fill={C.linea} />
    </g>
  );
}

export function IlustracionFurgoneta({ tipo, className }: P & { tipo: "jumper" | "rampa-3000" | "trasera-3500" }) {
  const etiquetas = {
    jumper: "Ilustración de una furgoneta de techo alto",
    "rampa-3000": "Ilustración de una furgoneta con rampa de carga trasera",
    "trasera-3500": "Ilustración de una furgoneta grande con acceso de carga trasero",
  } as const;

  // Longitud de la caja de carga según el vehículo
  const largo = tipo === "jumper" ? 210 : tipo === "rampa-3000" ? 230 : 250;
  const alto = tipo === "jumper" ? 108 : 118;
  const xCab = 70;
  const xCaja = xCab + 78;
  const finCaja = xCaja + largo;
  const top = 222 - alto;

  return (
    <svg viewBox="0 0 480 280" className={className} role="img" aria-label={etiquetas[tipo]}>
      <rect width="480" height="280" fill={C.suave} />
      <rect y="250" width="480" height="30" fill={C.linea} />
      {/* Cabina */}
      <path
        d={`M${xCab} 222 L${xCab} ${top + 46} Q${xCab + 4} ${top + 22} ${xCab + 34} ${top + 14} L${xCaja} ${top + 8} L${xCaja} 222 Z`}
        fill="#fff"
        stroke={C.oscuro}
        strokeWidth="3"
      />
      <path d={`M${xCab + 12} ${top + 48} Q${xCab + 16} ${top + 30} ${xCab + 38} ${top + 24} L${xCaja - 10} ${top + 20} L${xCaja - 10} ${top + 60} L${xCab + 12} ${top + 60} Z`} fill={C.marca} opacity="0.6" />
      {/* Caja de carga */}
      <rect x={xCaja} y={top} width={largo} height={222 - top} rx="8" fill="#fff" stroke={C.oscuro} strokeWidth="3" />
      <rect x={xCaja + 18} y={top + 40} width={largo - 36} height="14" rx="7" fill={C.marca} />
      <rect x={xCaja + 18} y={top + 62} width={(largo - 36) * 0.55} height="8" rx="4" fill={C.menta} />
      {/* Paragolpes */}
      <rect x={xCab - 8} y="214" width={finCaja - xCab + 16} height="12" rx="6" fill={C.oscuro} />
      <Rueda x={xCab + 40} />
      <Rueda x={finCaja - 50} />
      {tipo === "rampa-3000" && (
        <path d={`M${finCaja + 4} 214 L${finCaja + 70} 250`} stroke={C.sec} strokeWidth="10" strokeLinecap="round" />
      )}
      {tipo === "trasera-3500" && (
        <g>
          <rect x={finCaja + 4} y={top + 10} width="10" height={212 - top} rx="3" fill={C.sec} />
          <rect x={finCaja + 4} y="214" width="40" height="8" rx="3" fill={C.sec} />
        </g>
      )}
      {tipo === "jumper" && <rect x={xCaja + 6} y={top - 10} width={largo - 30} height="8" rx="4" fill={C.sec} opacity="0.5" />}
    </svg>
  );
}
