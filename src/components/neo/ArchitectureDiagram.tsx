"use client";
import React from "react";

export type ArchitectureDiagramType =
  | "agentkube"
  | "hirenix"
  | "react-agent"
  | "messydata";

interface ArchitectureDiagramProps {
  type: ArchitectureDiagramType;
  className?: string;
}

const NodeBox: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  label: string;
  sub?: string;
  textFill?: string;
}> = ({ x, y, w, h, fill, label, sub, textFill = "#0D0D0D" }) => (
  <g>
    <rect x={x + 4} y={y + 4} width={w} height={h} rx={6} fill="#0D0D0D" />
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={6}
      fill={fill}
      stroke="#0D0D0D"
      strokeWidth={3}
    />
    <text
      x={x + w / 2}
      y={y + (sub ? h / 2 - 4 : h / 2 + 5)}
      textAnchor="middle"
      fontFamily="monospace"
      fontSize={16}
      fontWeight={900}
      fill={textFill}
    >
      {label}
    </text>
    {sub && (
      <text
        x={x + w / 2}
        y={y + h / 2 + 16}
        textAnchor="middle"
        fontFamily="monospace"
        fontSize={12}
        fontWeight={700}
        fill={textFill}
        opacity={0.85}
      >
        {sub}
      </text>
    )}
  </g>
);

const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; dashed?: boolean; color?: string }> = ({
  x1,
  y1,
  x2,
  y2,
  dashed = false,
  color = "#0D0D0D",
}) => {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 10;
  const hx1 = x2 - head * Math.cos(angle - Math.PI / 6);
  const hy1 = y2 - head * Math.sin(angle - Math.PI / 6);
  const hx2 = x2 - head * Math.cos(angle + Math.PI / 6);
  const hy2 = y2 - head * Math.sin(angle + Math.PI / 6);
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={3.5}
        strokeDasharray={dashed ? "8 6" : undefined}
      />
      <polygon points={`${x2},${y2} ${hx1},${hy1} ${hx2},${hy2}`} fill={color} />
    </g>
  );
};

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  type,
  className = "",
}) => {
  return (
    <svg
      viewBox="0 0 800 450"
      className={`w-full h-full bg-[#FFFDF5] ${className}`}
      role="img"
      aria-label={`${type} system architecture diagram`}
    >
      <defs>
        <pattern
          id={`arch-grid-${type}`}
          width="32"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            stroke="#0D0D0D"
            strokeWidth="1"
            opacity="0.08"
          />
        </pattern>
      </defs>
      <rect width="800" height="450" fill="#FFFDF5" />
      <rect width="800" height="450" fill={`url(#arch-grid-${type})`} />

      {/* Top label strip */}
      <rect x="24" y="20" width="290" height="32" fill="#0D0D0D" />
      <text
        x="38"
        y="41"
        fontFamily="monospace"
        fontSize="13"
        fontWeight="900"
        fill="#B5E635"
      >
        SYSTEM ARCHITECTURE // LIVE MAP
      </text>

      {type === "agentkube" && (
        <>
          <NodeBox x={30} y={135} w={135} h={76} fill="#FFFFFF" label="CLIENT" sub="API Request" />
          <Arrow x1={169} y1={173} x2={208} y2={173} />
          <NodeBox x={212} y={135} w={145} h={76} fill="#B5E635" label="FASTAPI" sub="<15ms Enqueue" />
          <Arrow x1={361} y1={173} x2={400} y2={173} />
          <NodeBox x={404} y={135} w={145} h={76} fill="#FFDE59" label="REDIS" sub="Celery Broker" />
          <Arrow x1={553} y1={173} x2={592} y2={173} />
          <NodeBox x={596} y={120} w={174} h={106} fill="#6D4AFF" label="AWS EKS" sub="HPA 3→8 Workers" textFill="#FFFFFF" />

          <Arrow x1={683} y1={230} x2={683} y2={288} dashed />
          <NodeBox x={490} y={294} w={280} h={72} fill="#38BDF8" label="PROMETHEUS + GRAFANA" sub="SLO • Queue Depth • Latency" />
          <NodeBox x={30} y={294} w={280} h={72} fill="#FF7A9E" label="TERRAFORM + ARGO CD" sub="IaC & GitOps Sync" />
          <Arrow x1={314} y1={330} x2={486} y2={330} dashed />
          <rect x="30" y="392" width="740" height="34" fill="#0D0D0D" />
          <text x="400" y="414" textAnchor="middle" fontFamily="monospace" fontSize="14" fontWeight="900" fill="#B5E635">
            VERIFIED: 35/35 TESTS PASSING  •  &lt;15ms ENQUEUE  •  &lt;30s HPA SCALE
          </text>
        </>
      )}

      {type === "hirenix" && (
        <>
          <NodeBox x={30} y={100} w={155} h={74} fill="#FFFFFF" label="INPUTS" sub="PDF • GitHub • LI" />
          <Arrow x1={189} y1={137} x2={228} y2={137} />
          <NodeBox x={232} y={100} w={165} h={74} fill="#B5E635" label="FASTAPI" sub="Async Parse <200ms" />
          <Arrow x1={401} y1={137} x2={444} y2={137} />
          <NodeBox x={448} y={76} w={160} h={66} fill="#38BDF8" label="NVIDIA NIM" sub="Embeddings" />
          <NodeBox x={448} y={162} w={160} h={66} fill="#FFDE59" label="GPI ENGINE" sub="Repo Quality" />
          <Arrow x1={612} y1={109} x2={644} y2={140} />
          <Arrow x1={612} y1={195} x2={644} y2={166} />
          <NodeBox x={648} y={115} w={122} h={80} fill="#6D4AFF" label="PGVECTOR" sub="Supabase" textFill="#FFFFFF" />

          <Arrow x1={314} y1={178} x2={314} y2={266} />
          <NodeBox x={190} y={272} w={250} h={78} fill="#FF7A9E" label="GROQ LLAMA 3" sub="Voice Interview <2s" />
          <Arrow x1={444} y1={311} x2={498} y2={311} />
          <NodeBox x={502} y={272} w={268} h={78} fill="#FFFFFF" label="NEXT.JS DASHBOARD" sub="Match Score + Roadmap" />
          <rect x="30" y="392" width="740" height="34" fill="#0D0D0D" />
          <text x="400" y="414" textAnchor="middle" fontFamily="monospace" fontSize="14" fontWeight="900" fill="#B5E635">
            HYBRID ATS + SEMANTIC SEARCH  •  &lt;200ms API  •  50+ SKILL NODES
          </text>
        </>
      )}

      {type === "react-agent" && (
        <>
          <NodeBox x={30} y={145} w={145} h={78} fill="#FFFFFF" label="PLANNER" sub="Task Decomp" />
          <Arrow x1={179} y1={184} x2={216} y2={184} />
          <NodeBox x={220} y={145} w={160} h={78} fill="#38BDF8" label="TOOL ROUTER" sub="Groq / NIM" />
          <Arrow x1={384} y1={184} x2={421} y2={184} />
          <NodeBox x={425} y={145} w={155} h={78} fill="#FFDE59" label="EVALUATOR" sub="Fact Check" />
          <Arrow x1={584} y1={184} x2={622} y2={184} />
          <NodeBox x={626} y={145} w={144} h={78} fill="#B5E635" label="VERIFIED" sub="Final Output" />

          {/* Backtrack loop */}
          <path
            d="M 502 227 L 502 315 L 300 315 L 300 229"
            fill="none"
            stroke="#6D4AFF"
            strokeWidth={5}
            strokeDasharray="10 6"
          />
          <polygon points="300,224 290,242 310,242" fill="#6D4AFF" />
          <NodeBox x={305} y={278} w={192} h={64} fill="#FF7A9E" label="BACKTRACK" sub="Budget-Capped Retry" />
          <rect x="30" y="392" width="740" height="34" fill="#0D0D0D" />
          <text x="400" y="414" textAnchor="middle" fontFamily="monospace" fontSize="14" fontWeight="900" fill="#B5E635">
            10-TASK BENCHMARK: 41 SELF-CORRECTIONS  •  5/10 → 0/10 UNVERIFIED
          </text>
        </>
      )}

      {type === "messydata" && (
        <>
          <NodeBox x={30} y={120} w={155} h={88} fill="#FF7A9E" label="RAW SOURCES" sub="DB • API • CSV" />
          <Arrow x1={189} y1={164} x2={228} y2={164} />
          <NodeBox x={232} y={120} w={160} h={88} fill="#FFFFFF" label="EXACT MATCH" sub="Tier 1 Keys" />
          <Arrow x1={396} y1={164} x2={434} y2={164} />
          <NodeBox x={438} y={120} w={165} h={88} fill="#FFDE59" label="RAPIDFUZZ" sub="Tier 2 Scoring" />
          <Arrow x1={607} y1={144} x2={644} y2={122} />
          <Arrow x1={607} y1={184} x2={644} y2={208} />
          <NodeBox x={648} y={78} w={122} h={72} fill="#B5E635" label="518 AUTO" sub="Golden Rec" />
          <NodeBox x={648} y={180} w={122} h={72} fill="#38BDF8" label="20 TRIAGE" sub="Manual Review" />

          <NodeBox x={232} y={276} w={370} h={74} fill="#6D4AFF" label="STREAMLIT LINEAGE + POSTGRES" sub="Idempotent Audit Trail &amp; GitHub Actions CI" textFill="#FFFFFF" />
          <Arrow x1={520} y1={212} x2={520} y2={270} dashed />
          <rect x="30" y="392" width="740" height="34" fill="#0D0D0D" />
          <text x="400" y="414" textAnchor="middle" fontFamily="monospace" fontSize="14" fontWeight="900" fill="#B5E635">
            518 AUTO-MERGES  •  20 TRIAGE QUEUE  •  IDEMPOTENT ETL
          </text>
        </>
      )}
    </svg>
  );
};

export default ArchitectureDiagram;
