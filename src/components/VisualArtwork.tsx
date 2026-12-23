import { useEffect, useState } from 'react';
import { Lang, ProjectItem } from '../data/portfolio';
import { Skeleton } from './Skeleton';

export function GitOpsPipelineSvg({ compact = false }: { compact?: boolean }) {
  const nodes = [
    { label: 'Git', sub: 'YAML', x: 34, color: '#7B97B8' },
    { label: 'Jenkins', sub: 'CI', x: 118, color: '#B7BBC4' },
    { label: 'Sonar', sub: 'Quality', x: 202, color: '#7B97B8' },
    { label: 'Nexus', sub: 'Registry', x: 286, color: '#9EB2C8' },
    { label: 'Docker', sub: 'Image', x: 370, color: '#7B97B8' },
    { label: 'ArgoCD', sub: 'GitOps', x: 454, color: '#F2F4F7' },
    { label: 'K8s', sub: 'Ingress', x: 538, color: '#8FB5A3' },
  ];

  return (
    <svg
      viewBox="0 0 580 124"
      className={`w-full rounded-xl bg-[#0E1624] ${compact ? 'h-auto' : 'h-36'}`}
      role="img"
      aria-label="CI/CD and GitOps Delivery Pipeline"
    >
      <defs>
        <linearGradient id="pipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7B97B8" stopOpacity="0.95" />
          <stop offset="52%" stopColor="#B7BBC4" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#8FB5A3" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      <line x1="16" y1="56" x2="564" y2="56" stroke="rgba(183,187,196,0.18)" strokeWidth="1" />
      <line x1="34" y1="56" x2="538" y2="56" stroke="url(#pipeGrad)" strokeWidth="2.5" className="flow-dash" />

      {nodes.map((n) => (
        <g key={n.label} transform={`translate(${n.x}, 56)`}>
          <rect
            x="-31"
            y="-22"
            width="62"
            height="44"
            rx="10"
            fill="rgba(16,24,38,0.96)"
            stroke={n.color}
            strokeOpacity="0.72"
            strokeWidth="1.25"
          />
          <circle cx="0" cy="-9" r="3" fill={n.color} />
          <text x="0" y="6" textAnchor="middle" fill="#F2F4F7" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
            {n.label}
          </text>
          <text x="0" y="16" textAnchor="middle" fill="#9FA6B0" fontSize="7.2" fontFamily="JetBrains Mono, monospace">
            {n.sub}
          </text>
        </g>
      ))}

      <path d="M 538 82 Q 496 108 454 82" fill="none" stroke="#B7BBC4" strokeOpacity="0.58" strokeWidth="1.2" className="flow-dash" />
      <text x="496" y="113" textAnchor="middle" fill="#B7BBC4" fontSize="8" fontFamily="JetBrains Mono, monospace">
        Prometheus Metrics
      </text>
      <text x="160" y="113" textAnchor="middle" fill="#8FA9C7" fontSize="8" fontFamily="JetBrains Mono, monospace">
        OCR (MuPDF + EasyOCR) · Gemini API · Embeddings
      </text>
    </svg>
  );
}

function ProjectPreviewImage({ project, lang }: { project: ProjectItem; lang: Lang }) {
  const imgSrc = project.previewImageByLang?.[lang] ?? project.previewImage;
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [imgSrc]);

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-[#DCE1E8] bg-[#EAEEF3] dark:border-[#2E3745] dark:bg-[#0B1018]">
      {!loaded && (
        <div className="absolute inset-0 z-10">
          <Skeleton variant="project-media" label={`Loading ${project.title} preview`} />
        </div>
      )}
      <img
        src={imgSrc}
        alt={project.title}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-[opacity,transform] duration-200 ease-out group-hover:scale-105 group-hover:duration-700 ${
          project.artwork === 'codtech-store' ? 'object-left-top' : 'object-top'
        } ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101826]/70 via-transparent to-transparent" />
      {project.videoSrc ? (
        <>
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/45 bg-[#101826]/88 text-white shadow-xl transition duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-[#101826] md:bg-[#101826]/80 md:backdrop-blur-md">
              <i className="fa-solid fa-play ml-0.5 text-sm" />
            </span>
          </span>
          <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#101826]/88 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white md:bg-[#101826]/82 md:backdrop-blur-md">
            <i className="fa-solid fa-video text-[9px] text-[#B7BBC4]" />
            {lang === 'en' ? `Demo Video · ${project.videoDuration}` : `Démo Vidéo · ${project.videoDuration}`}
          </span>
        </>
      ) : (
        <span className="absolute bottom-2.5 left-3 rounded-full border border-white/25 bg-[#101826]/88 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white md:bg-[#101826]/80 md:backdrop-blur-md">
          {lang === 'en' ? 'Real Capture' : 'Capture réelle'}
        </span>
      )}
    </div>
  );
}

export function ProjectVisual({ project, lang = 'en' }: { project: ProjectItem; lang?: Lang }) {
  if (project.previewImage) {
    return <ProjectPreviewImage project={project} lang={lang} />;
  }

  if (project.artwork === 'findme') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-[#222A3C] bg-[#0E1624] px-2 dark:border-[#2E3745]">
        <GitOpsPipelineSvg compact />
      </div>
    );
  }

  if (project.artwork === 'quant') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-[#222A3C] bg-[#0E1624] p-4 dark:border-[#2E3745]">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#C5CAD3]">
          <span className="flex items-center gap-1.5 text-[#8FB5A3]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8FB5A3]" />
            L2 DEPTH · 150 PERPS
          </span>
          <span className="text-[#8FA9C7]">GEMINI COUNCIL</span>
        </div>
        <svg viewBox="0 0 360 95" className="h-24 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="quantFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7B97B8" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#7B97B8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 78 L28 70 L56 74 L84 52 L112 58 L140 36 L168 44 L196 24 L224 31 L252 16 L280 28 L308 14 L336 20 L360 8 L360 95 L0 95 Z" fill="url(#quantFill)" />
          <path d="M0 78 L28 70 L56 74 L84 52 L112 58 L140 36 L168 44 L196 24 L224 31 L252 16 L280 28 L308 14 L336 20 L360 8" fill="none" stroke="#8FA9C7" strokeWidth="2" />
          <path d="M0 84 L48 79 L96 66 L144 61 L192 48 L240 42 L288 34 L360 22" fill="none" stroke="#F2F4F7" strokeWidth="1.4" className="flow-dash" />
        </svg>
        <div className="flex justify-between font-mono text-[10px] text-[#9FA6B0]">
          <span>Web Workers</span>
          <span>Slippage Engine</span>
          <span>Edge Proxy</span>
        </div>
      </div>
    );
  }

  if (project.artwork === 'codtech-store') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-[#222A3C] bg-[#0E1624] p-4 dark:border-[#2E3745]">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#C5D3E3]">
          <span>MULTI-SUPPLIER ENGINE</span>
          <span className="rounded bg-[#222A3C] px-2 py-0.5 text-[#F2F4F7]">180+ SKUs</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['Supplier A', 'Supplier B', 'Best Price'].map((label, i) => (
            <div
              key={label}
              className={`rounded-lg border p-2.5 text-center ${
                i === 2
                  ? 'border-[#7B97B8]/70 bg-[#222A3C] text-white'
                  : 'border-[#2E3745] bg-[#141D2E] text-[#B7BBC4]'
              }`}
            >
              <i className={`fa-solid ${i === 2 ? 'fa-check-double' : 'fa-plug'} mb-1 text-xs`} />
              <div className="font-mono text-[10px]">{label}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-lg border border-[#2E3745] bg-[#141D2E] px-3 py-1.5 font-mono text-[10px] text-[#E2E7EE]">
          <span>D17 / Flouci</span>
          <i className="fa-solid fa-arrow-right text-[9px] text-[#7B97B8]" />
          <span>WhatsApp Admin</span>
          <i className="fa-solid fa-arrow-right text-[9px] text-[#8FB5A3]" />
          <span>Auto Email</span>
        </div>
      </div>
    );
  }

  if (project.artwork === 'powerbi') {
    const bars = [38, 62, 54, 78, 69, 91, 82];
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-[#222A3C] bg-[#0E1624] p-4 dark:border-[#2E3745]">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#C5CAD3]">
          <span className="text-[#F2F4F7]">DAX · STAR SCHEMA</span>
          <span>12 CERTS / 37 HRS</span>
        </div>
        <div className="flex h-20 items-end justify-between gap-2 px-1">
          {bars.map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className={`flex-1 rounded-t-md ${
                i % 2 === 0
                  ? 'bg-gradient-to-t from-[#354E6E]/70 to-[#8FA9C7]'
                  : 'bg-gradient-to-t from-[#5A626D]/70 to-[#E2E7EE]'
              }`}
            />
          ))}
        </div>
        <div className="flex justify-between font-mono text-[10px] text-[#9FA6B0]">
          <span>Customer Churn</span>
          <span>HR Analytics</span>
          <span>EDA</span>
        </div>
      </div>
    );
  }

  if (project.artwork === 'orange') {
    const facts = ['RDV', 'Mobile', 'Data', 'Churn', 'Susp.', 'Target'];
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-[#222A3C] bg-[#0E1624] p-4 dark:border-[#2E3745]">
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="text-[#C5D3E3]">CONSTELLATION DW · GIMSI</span>
          <span className="rounded bg-[#222A3C] px-2 py-0.5 text-[#F2F4F7]">6 Facts</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {facts.map((f) => (
            <div
              key={f}
              className="rounded-lg border border-[#2E3745] bg-[#141D2E] px-2 py-1.5 text-center font-mono text-[10px] text-[#E2E7EE]"
            >
              fact_{f.toLowerCase()}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-lg border border-[#2E3745] bg-[#141D2E] px-2.5 py-1.5 font-mono text-[9.5px] text-[#B7BBC4]">
          <span>Talend ETL</span>
          <i className="fa-solid fa-arrow-right text-[8px] text-[#7B97B8]" />
          <span>SQL Server</span>
          <i className="fa-solid fa-arrow-right text-[8px] text-[#8FA9C7]" />
          <span>Power BI · MA</span>
        </div>
      </div>
    );
  }

  if (project.artwork === 'cv-module') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-[#222A3C] bg-[#0E1624] p-4 dark:border-[#2E3745]">
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="text-[#C5D3E3]">DUAL-ENGINE CV PARSER</span>
          <span className="rounded bg-[#222A3C] px-2 py-0.5 text-[#F2F4F7]">PDF → JSON</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-[#7B97B8]/45 bg-[#1B2638] p-2.5">
            <div className="mb-1 flex items-center gap-1.5 font-mono text-[9.5px] font-semibold text-[#C5D3E3]">
              <i className="fa-solid fa-wand-magic-sparkles" />
              TRACK A · LLM
            </div>
            <div className="font-mono text-[9.5px] text-[#F2F4F7]">PyPDF2 + Gemini Pro</div>
            <div className="font-mono text-[9px] text-[#9FA6B0]">Streamlit JSON UI</div>
          </div>
          <div className="rounded-lg border border-[#86898E]/40 bg-[#141D2E] p-2.5">
            <div className="mb-1 flex items-center gap-1.5 font-mono text-[9.5px] font-semibold text-[#B7BBC4]">
              <i className="fa-solid fa-code" />
              TRACK B · RULES
            </div>
            <div className="font-mono text-[9.5px] text-[#F2F4F7]">pdfplumber + Regex</div>
            <div className="font-mono text-[9px] text-[#9FA6B0]">Flask · 18 Functions</div>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[9.5px] text-[#9FA6B0]">
          <span>Emails · Skills</span>
          <span>Patterns · Arch</span>
          <span className="text-[#8FB5A3]">Pre-Find Me</span>
        </div>
      </div>
    );
  }

  const metaMap = {
    'cv-module': { icon: 'fa-file-waveform', tag: 'PYPDF2 · PDFPLUMBER · GEMINI', accent: 'text-[#222A3C] border-[#B7BBC4]/60 bg-[#E6EBF1] dark:bg-[#0E1624] dark:text-[#C5D3E3] dark:border-[#2E3745]' },
    cipem: { icon: 'fa-book-open-reader', tag: 'MONGODB · EXPRESS · REACT · NODE', accent: 'text-[#222A3C] border-[#B7BBC4]/60 bg-[#E8ECEF] dark:bg-[#0E1624] dark:text-[#B7BBC4] dark:border-[#2E3745]' },
    orange: { icon: 'fa-database', tag: 'SQL SERVER · TALEND · POWER BI', accent: 'text-[#222A3C] border-[#B7BBC4]/60 bg-[#E6EBF1] dark:bg-[#0E1624] dark:text-[#C5D3E3] dark:border-[#2E3745]' },
    kalemni: { icon: 'fa-qrcode', tag: 'WEBRTC · THREE.JS · SUPABASE RLS', accent: 'text-[#222A3C] border-[#B7BBC4]/60 bg-[#E6EBF1] dark:bg-[#0E1624] dark:text-[#C5D3E3] dark:border-[#2E3745]' },
    codzy: { icon: 'fa-graduation-cap', tag: 'ANGULAR 18 · SPRING BOOT · SSE', accent: 'text-[#222A3C] border-[#B7BBC4]/60 bg-[#DCE5EE] dark:bg-[#0E1624] dark:text-[#8FA9C7] dark:border-[#2E3745]' },
  };
  const info = metaMap[project.artwork];

  return (
    <div className={`relative flex h-44 w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border p-4 ${info.accent}`}>
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-current/20 bg-white/85 dark:bg-[#161F2E]">
        <i className={`fa-solid ${info.icon} text-2xl`} />
      </div>
      <span className="font-mono text-[10px] font-medium tracking-wider text-[#2E3745] dark:text-[#C5CAD3]">
        {info.tag}
      </span>
    </div>
  );
}
