import Image from "next/image";
import me from "@/public/images/me.jpg";

export function Portrait() {
  return (
    <div className="portrait">
      <div className="print">
        <div className="crop">
          <Image src={me} alt="Seth Addo smiling, in a grey suit and white shirt" fill sizes="(max-width: 760px) 160px, 360px" placeholder="blur" priority />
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

function Platform() {
  const nodes = [[70, 40, "Fees"], [180, 28, "Results"], [290, 40, "Parents"], [70, 190, "Otti AI"], [180, 202, "Admin"], [290, 190, "LMS"]] as const;
  return (
    <>
      <rect x="148" y="70" width="64" height="94" rx="12" fill="#fffef6" stroke="#5b21b6" />
      <path d="M170 78h20M172 154h16" stroke="#5b21b6" />
      <text x="180" y="113" fontSize="11" textAnchor="middle" fill="#5b21b6" stroke="none">SMS</text>
      <text x="180" y="130" fontSize="11" textAnchor="middle" fill="#5b21b6" stroke="none">USSD</text>
      {nodes.map(([x, y, label]) => (
        <g key={label}>
          <path d={`M${x} ${y}L180 117`} strokeDasharray="4 4" opacity=".7" />
          <rect x={x - 31} y={y - 13} width="62" height="26" rx="13" fill="#fffef6" stroke="#5b21b6" />
          <text x={x} y={y + 4} fontSize="11" textAnchor="middle" fill="#5b21b6" stroke="none">{label}</text>
        </g>
      ))}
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
        {id === "mysapienta" ? <Platform /> : id === "research" ? <Research /> : <Bus />}
      </svg>
    </div>
  );
}
