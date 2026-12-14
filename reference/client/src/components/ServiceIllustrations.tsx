export function ServiceIllustration({ id }: { id: string }) {
  if (id === "restaurants" || id === "cicd-devops") {
    return (
      <div className="relative flex h-[168px] w-full items-center justify-center overflow-hidden rounded-[16px] bg-[#EEF5FF] dark:bg-[#162338]">
        <svg viewBox="0 0 280 120" className="h-[104px] w-[240px]" aria-hidden>
          {/* Chat order bubble */}
          <rect
            x="22"
            y="42"
            width="58"
            height="36"
            rx="10"
            fill="#2E75E6"
          />
          <path d="M36 78 L28 90 L48 78 Z" fill="#2E75E6" />
          <line x1="34" y1="54" x2="68" y2="54" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="34" y1="64" x2="54" y2="64" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />

          {/* Dotted connector */}
          <line
            x1="92"
            y1="60"
            x2="174"
            y2="60"
            stroke="#93B4E8"
            strokeWidth="2.5"
            strokeDasharray="2 9"
            strokeLinecap="round"
          />

          {/* Mobile order confirmation phone */}
          <rect
            x="184"
            y="14"
            width="58"
            height="92"
            rx="12"
            className="fill-white stroke-[#111827] dark:fill-[#0F172A] dark:stroke-slate-200"
            strokeWidth="2.2"
          />
          <line
            x1="205"
            y1="23"
            x2="221"
            y2="23"
            className="stroke-[#94A3B8]"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <rect
            x="194"
            y="44"
            width="38"
            height="28"
            rx="7"
            className="fill-[#EBF3FF] stroke-[#2E75E6] dark:fill-[#1E3A5F]"
            strokeWidth="1.6"
          />
          <circle cx="213" cy="58" r="8" fill="#2E75E6" />
          <path
            d="M209.5 58 L212 60.5 L216.8 55.5"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (id === "recruitment" || id === "cloud-iac") {
    return (
      <div className="relative flex h-[168px] w-full items-center justify-center overflow-hidden rounded-[16px] bg-[#EEF5FF] dark:bg-[#162338]">
        <svg viewBox="0 0 280 120" className="h-[104px] w-[240px]" aria-hidden>
          {/* ATS Job card */}
          <rect
            x="24"
            y="28"
            width="78"
            height="58"
            rx="10"
            className="fill-white stroke-[#111827] dark:fill-[#0F172A] dark:stroke-slate-200"
            strokeWidth="2.2"
          />
          <rect x="36" y="42" width="38" height="8" rx="4" fill="#2E75E6" />
          <line x1="36" y1="60" x2="88" y2="60" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="36" y1="71" x2="72" y2="71" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />

          {/* Dotted connector */}
          <line
            x1="112"
            y1="58"
            x2="164"
            y2="58"
            stroke="#93B4E8"
            strokeWidth="2.5"
            strokeDasharray="2 9"
            strokeLinecap="round"
          />

          {/* 60-second mobile apply */}
          <rect
            x="174"
            y="14"
            width="64"
            height="92"
            rx="12"
            className="fill-white stroke-[#111827] dark:fill-[#0F172A] dark:stroke-slate-200"
            strokeWidth="2.2"
          />
          <rect x="184" y="30" width="44" height="10" rx="4" fill="#DBEAFE" />
          <rect x="184" y="47" width="44" height="10" rx="4" fill="#DBEAFE" />
          <rect x="184" y="66" width="44" height="16" rx="6" fill="#2E75E6" />
          <line x1="196" y1="74" x2="216" y2="74" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-[168px] w-full items-center justify-center overflow-hidden rounded-[16px] bg-[#EEF5FF] dark:bg-[#162338]">
      <svg viewBox="0 0 280 120" className="h-[104px] w-[240px]" aria-hidden>
        {/* Beam */}
        <rect
          x="26"
          y="88"
          width="228"
          height="16"
          rx="4"
          className="fill-white stroke-[#111827] dark:fill-[#0F172A] dark:stroke-slate-200"
          strokeWidth="2.2"
        />
        <line x1="42" y1="96" x2="88" y2="96" stroke="#93B4E8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="192" y1="96" x2="238" y2="96" stroke="#93B4E8" strokeWidth="2.2" strokeLinecap="round" />

        {/* Nail */}
        <rect x="133" y="74" width="14" height="4" rx="1.5" className="fill-[#111827] dark:fill-slate-200" />
        <rect x="138" y="78" width="4" height="10" className="fill-[#111827] dark:fill-slate-200" />

        {/* Blue Hammer */}
        <g transform="rotate(20 165 44)">
          <rect x="150" y="36" width="66" height="9" rx="4.5" fill="#93C5FD" stroke="#111827" strokeWidth="2" />
          <path
            d="M138 18 L156 18 C160 18 162 21 162 25 L162 56 C162 59 159 61 155 61 L142 61 C139 61 137 58 137 55 L137 46 L130 46 L130 34 L138 34 Z"
            fill="#2E75E6"
          />
        </g>
      </svg>
    </div>
  );
}
