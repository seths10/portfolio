import Image from "next/image";

export function Portrait() {
  return (
    <div className="portrait">
      <div className="print">
        <div className="crop">
          <Image src="/images/me.jpg" alt="Seth Addo taking a mirror selfie" fill sizes="(max-width: 760px) 160px, 360px" priority />
        </div>
        <svg viewBox="0 0 110 40" aria-hidden className="signature">
          <path d="M32 10C46-4 5 8 6 15c1 5 34-3 29 7C30 32-8 36 7 24M31 26c20-9 10-12 6-5-5 12 8 5 20-8L64 3C55 14 41 38 63 20L80 2 62 29c23-23 6 3 28-8M43 15l36-6M20 37q48-10 79-8" />
        </svg>
      </div>
      <svg viewBox="0 0 420 370" className="marks" aria-hidden>
        <path d="M335 74l24-29m-16 45 39-12m-40 30 27 7M12 264c10 39 78 19 57-6-14-17-40 35 33 53m-14-20 17 21-26 8" />
      </svg>
    </div>
  );
}

function Otti() {
  return (
    <>
      <g transform="rotate(-12 115 114)" fill="#244fe3">
        <rect x="54" y="34" width="111" height="164" rx="17" />
        <path d="M95 44h29M99 188h21M68 76V59h16m51 0h16v17M68 126v17h16m51 0h16v-17" />
        <circle cx="109" cy="165" r="12" />
        <circle cx="109" cy="165" r="8" fill="white" />
        <text x="109" y="107" fontSize="17">2x + 1 = 7</text>
      </g>
      <path d="M168 74Q191 31 237 67m-16-1 17 2-5-14" strokeDasharray="5 4" />
      <g transform="rotate(7 250 134)" stroke="#173cb6">
        <rect x="190" y="86" width="132" height="106" rx="8" fill="#163bbb" />
        <rect x="185" y="81" width="132" height="106" rx="8" fill="#fffef6" />
        <path d="M186 109h130M186 134h130M186 160h130" opacity=".15" />
        <text x="251" y="102" fontSize="15" fill="#173cb6">2x = 7 − 1</text>
        <text x="251" y="127" fontSize="15" fill="#173cb6">2x = 6</text>
        <text x="251" y="154" fontSize="16" fill="#173cb6">x = 3</text>
        <path d="M223 166q32-6 54-4m5-9 5 5 12-16" />
      </g>
      <path d="M298 32q0 18-16 19 16 1 16 18 2-17 17-18-16-1-17-19Zm-25 12V30m-7 7h14" />
    </>
  );
}

function Research() {
  return (
    <>
      <path d="M57 107v50m246-50v50M180 97v107" strokeDasharray="4 5" />
      {[66, 33, 0].map((dy, i) => (
        <g key={dy} transform={`translate(0 ${dy})`}>
          <path d="M180 29 304 82 180 137 56 82Z" fill={["#2d7866", "#84c6ab", "#f3fff0"][i]} />
          <path d="M56 82v7l124 55 124-55v-7l-124 55Z" fill="#fbfff2" />
        </g>
      ))}
      <path d="m108 81 57-24 50 21-52 24Z" fill="#c7ead7" />
      <path d="m121 81 15-1 5-9 17 3 12-5 25 6m-19 29 51-22m-40 27 53-23m-42 28 34-15" />
      <circle cx="233" cy="64" r="36" fill="#f3fff0" fillOpacity=".8" strokeWidth="4" />
      <path d="m262 87 40 30" strokeWidth="10" />
      <path d="M212 58q4-12 18-14M66 53l-9-10m22 4-2-14m-17 33-14-3" />
    </>
  );
}

function Bus() {
  return (
    <>
      <path d="m-5 63 135 65 102-138m-206 260 110-117 100 46 60-97 80 29M129 250l75-99L66-9m294 44-90 15-80-64M260 242l55-96 58 14" opacity=".18" strokeWidth="12" />
      <path d="M0 182h63l41-52h115l68-86h73" stroke="#c35924" strokeWidth="4" strokeDasharray="6 8" />
      <path d="M294 65c0 18-24 46-24 46s-24-28-24-46a24 24 0 0 1 48 0Z" fill="#ff7540" />
      <circle cx="270" cy="65" r="9" fill="#fff6d8" />
      <g transform="translate(84 66) rotate(-5 90 60)">
        <path d="M3 95V28Q3 9 20 9h115q15 0 18 14l11 42v30Z" fill="#ffc44a" />
        <path d="M4 68h158M4 85h159M3 29h152" />
        <path d="M13 35h82v26H13Zm97 0h12v48h-12Zm20 0h19l7 26h-26Z" fill="#fffbeb" />
        <path d="M40 35v26m27-26v26M14 76h34m96 0h14M22 20h37" />
        {[35,134].map(x => <g key={x}><circle cx={x} cy="95" r="15" fill="#303033" /><circle cx={x} cy="95" r="7" fill="#fff6d8" /></g>)}
        <path d="M-8 51h-21m21 14h-38m38 15h-17" />
      </g>
    </>
  );
}

export function Illustration({ id }: { id: string }) {
  return (
    <div className={`drawing ${id}`} aria-hidden>
      <svg viewBox="0 0 360 230" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {id === "otti" ? <Otti /> : id === "research" ? <Research /> : <Bus />}
      </svg>
    </div>
  );
}
