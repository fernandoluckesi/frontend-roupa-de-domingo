import styled, { keyframes } from "styled-components";

/** Pamonha mole: murcha, suando frio, joelho batendo e bandeira branca na mao. */

const tremble = keyframes`
  0%, 100% { transform: translateX(-1.2px); }
  50% { transform: translateX(1.2px); }
`;

const wave = keyframes`
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(7deg); }
`;

const drip = keyframes`
  0% { transform: translateY(0); opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { transform: translateY(34px); opacity: 0; }
`;

// prefers-reduced-motion ja desliga as animacoes em styles/global.ts
const Drawing = styled.svg`
  display: block;
  width: min(320px, 56vw);
  height: auto;
  margin: 0 auto;

  .body {
    animation: ${tremble} 180ms linear infinite;
  }

  .flag {
    transform-origin: 318px 262px;
    animation: ${wave} 1.1s ease-in-out infinite;
  }

  .drop {
    animation: ${drip} 1.8s ease-in infinite;
  }

  .drop.late {
    animation-delay: 0.9s;
  }
`;

const INK = "#1c1a14";

/** Contorno escuro com miolo claro: o traco sozinho some no tema escuro */
function Limb({ d }: { d: string }) {
  return (
    <>
      <path d={d} fill="none" strokeWidth="17" />
      <path d={d} fill="none" stroke="#f3c94c" strokeWidth="8" />
    </>
  );
}

export function SoftPamonha() {
  return (
    <Drawing
      viewBox="0 0 400 420"
      role="img"
      aria-label="Uma pamonha murcha e apavorada, suando, com os joelhos tremendo e uma bandeira branca na mão"
      stroke={INK}
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* poca de suor (a gente espera) */}
      <path
        d="M92 392c-14-14 26-22 52-20 30-10 92-10 118 0 34-4 62 10 44 22-16 12-196 14-214-2Z"
        fill="#9fd8ee"
        stroke="none"
      />

      <g className="body">
        {/* pernas: joelhos para dentro */}
        <Limb d="M156 318q30 22 24 40l-18 26h-20" />
        <Limb d="M240 318q-32 22-26 40l18 26h20" />

        {/* braco caido, sem forca */}
        <Limb d="M92 236q-34 14-30 62" />

        {/* palha de tras */}
        <path
          d="M108 176C86 146 70 138 46 146c18 10 26 34 46 58ZM274 168c12-34 34-46 62-38-18 8-26 36-42 62Z"
          fill="#8fae4b"
        />

        {/* massa: o topo despenca para o lado */}
        <path
          d="M96 250C84 170 90 104 138 78c44-26 108-30 146 2 34 26 60 52 58 104-2 30-34 30-36 4-2-18-8-30-18-36 8 36 6 66 2 98Z"
          fill="#ffd95a"
        />
        <path
          d="M122 130c4-22 16-36 34-42"
          fill="none"
          stroke="#fff0b0"
          strokeWidth="9"
        />

        {/* palha da frente, frouxa */}
        <path
          d="M92 196c18 22 40 30 62 26 16 16 54 18 74 0 24 2 48-8 66-28 22 46 12 104-24 126-38 22-112 22-148 0-36-24-50-78-30-124Z"
          fill="#b9d36b"
        />
        <path
          d="M154 222c-12 34-8 72 8 106M228 222c14 34 10 72-8 108M190 236c-4 30-2 64 2 98"
          fill="none"
          stroke="#7f9c3f"
          strokeWidth="4"
        />

        {/* barbante desamarrando */}
        <path d="M82 268c58 22 160 22 222-2" fill="none" stroke="#e9dcc0" strokeWidth="11" />
        <path
          d="M196 284c-22-18-40-2-24 8 10 6 22-2 24-8 6-20 34-14 26 2-6 10-20 4-26-2Zm0 0-12 34m12-34 18 30"
          fill="none"
          stroke="#e9dcc0"
          strokeWidth="6"
        />

        {/* braco da bandeira */}
        <Limb d="M290 250q18 24 30 6" />

        {/* rosto */}
        <path d="M134 112l30-14M250 112l-30-14" fill="none" />
        <ellipse cx="156" cy="138" rx="21" ry="24" fill="#fff" />
        <ellipse cx="228" cy="138" rx="21" ry="24" fill="#fff" />
        <circle cx="162" cy="146" r="6" fill={INK} stroke="none" />
        <circle cx="222" cy="146" r="6" fill={INK} stroke="none" />
        <path
          d="M162 190q8-12 15 0t15 0 15 0 15 0"
          fill="none"
        />
        <path
          d="M138 164c-8 12-10 20-2 24 10 2 12-10 2-24ZM246 164c8 12 10 20 2 24-10 2-12-10-2-24Z"
          fill="#6cc4e8"
          strokeWidth="3"
        />
      </g>

      {/* suor */}
      <path
        className="drop"
        d="M74 92c-10 14-12 24-2 28 12 2 14-12 2-28Z"
        fill="#6cc4e8"
        strokeWidth="3"
      />
      <path
        className="drop late"
        d="M330 60c-10 14-12 24-2 28 12 2 14-12 2-28Z"
        fill="#6cc4e8"
        strokeWidth="3"
      />

      {/* bandeira branca */}
      <g className="flag">
        <path d="M318 274V166" stroke="#a9763f" strokeWidth="8" />
        <path d="M320 168c22-12 34 10 60-2v50c-26 12-38-10-60 2Z" fill="#fff" />
      </g>
    </Drawing>
  );
}
