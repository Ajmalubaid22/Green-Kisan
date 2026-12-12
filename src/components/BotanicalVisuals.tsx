import React from 'react';

export function GreenKisanMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="#14452F" />
      <path
        d="M9.5 22.5C9.5 14.5 14.5 9.5 23 8.5C22.5 16.5 18 22.5 9.5 22.5Z"
        fill="#389855"
      />
      <path
        d="M9.5 22.5L19 13"
        stroke="#FAF8F3"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M14.5 17.5V14M14.5 17.5H18"
        stroke="#FAF8F3"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Custom botanical line-art visual panel for the Hero section.
 * Replaces decorative stock/generated photography with a clear diagnostic schematic.
 */
export function BotanicalInspectionSchematic() {
  return (
    <div className="h-full bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
      <div className="flex items-center justify-between gap-4 border-b border-[#EFEAE0] pb-4">
        <div>
          <p className="text-xs font-medium text-[#6D4C3D]">Instant Crop Advisory</p>
          <p className="text-base font-display font-semibold text-[#14452F] mt-0.5">
            Disease &amp; Pest Fertilizer Finder
          </p>
        </div>
        <span className="text-xs font-mono tabular-nums text-[#2D7A47]">
          Mineral + Organic
        </span>
      </div>

      {/* Clean inline SVG workflow illustration */}
      <div className="bg-[#FAF8F3] border border-[#EAE4D6] rounded-xl p-5 flex items-center justify-center">
        <svg
          viewBox="0 0 360 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full max-w-[340px] h-auto"
          role="img"
          aria-label="Schematic showing disease and pest input mapped to fertilizer choice, application steps, and organic alternatives"
        >
          {/* Input box */}
          <rect x="16" y="18" width="328" height="48" rx="10" fill="#FFFFFF" stroke="#D4CCB8" strokeWidth="1.5" />
          <text x="32" y="39" fill="#6D4C3D" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Farmer Enters Disease &amp; Pest Name
          </text>
          <text x="32" y="54" fill="#14452F" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            e.g., Early Blight + Aphids on Tomato
          </text>

          {/* Flow connector */}
          <path d="M180 66V88" stroke="#2D7A47" strokeWidth="1.75" strokeDasharray="3 3" />
          <path d="M174 82L180 90L186 82" stroke="#2D7A47" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />

          {/* Three output pillars */}
          <rect x="16" y="96" width="102" height="94" rx="10" fill="#E7F3EB" stroke="#2D7A47" strokeWidth="1.25" />
          <text x="26" y="118" fill="#14452F" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            1. Fertilizer
          </text>
          <text x="26" y="135" fill="#314439" fontSize="9.2" fontFamily="Plus Jakarta Sans, sans-serif">
            Right nutrients
          </text>
          <text x="26" y="149" fill="#314439" fontSize="9.2" fontFamily="Plus Jakarta Sans, sans-serif">
            for recovery
          </text>
          <text x="26" y="174" fill="#2D7A47" fontSize="8.8" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Balanced N-P-K
          </text>

          <rect x="129" y="96" width="102" height="94" rx="10" fill="#FFFFFF" stroke="#D4CCB8" strokeWidth="1.25" />
          <text x="139" y="118" fill="#14452F" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            2. How to Use
          </text>
          <text x="139" y="135" fill="#314439" fontSize="9.2" fontFamily="Plus Jakarta Sans, sans-serif">
            Timing, soil
          </text>
          <text x="139" y="149" fill="#314439" fontSize="9.2" fontFamily="Plus Jakarta Sans, sans-serif">
            method &amp; steps
          </text>
          <text x="139" y="174" fill="#6D4C3D" fontSize="8.8" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Safe Label Guide
          </text>

          <rect x="242" y="96" width="102" height="94" rx="10" fill="#F4EBE4" stroke="#75503B" strokeWidth="1.25" />
          <text x="252" y="118" fill="#5D3E2E" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            3. Organic
          </text>
          <text x="252" y="135" fill="#4A3224" fontSize="9.2" fontFamily="Plus Jakarta Sans, sans-serif">
            Vermicompost,
          </text>
          <text x="252" y="149" fill="#4A3224" fontSize="9.2" fontFamily="Plus Jakarta Sans, sans-serif">
            Neem &amp; Bio
          </text>
          <text x="252" y="174" fill="#2D7A47" fontSize="8.8" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Eco-Friendly
          </text>
        </svg>
      </div>

      {/* Summary highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#EFEAE0]">
        <div>
          <p className="text-xs text-[#6B776F]">Input</p>
          <p className="text-sm font-semibold text-[#14452F] mt-0.5">Disease &amp; Pest Name</p>
        </div>
        <div>
          <p className="text-xs text-[#6B776F]">Output</p>
          <p className="text-sm font-semibold text-[#14452F] mt-0.5">Fertilizer &amp; Usage</p>
        </div>
        <div>
          <p className="text-xs text-[#6B776F]">Eco Priority</p>
          <p className="text-sm font-semibold text-[#14452F] mt-0.5">Organic Options</p>
        </div>
      </div>
    </div>
  );
}

export function SoilCycleDiagram() {
  return (
    <svg
      viewBox="0 0 320 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      role="img"
      aria-label="Soil health layers diagram showing organic mulch, active root zone, and mineral subsoil"
    >
      <rect x="8" y="16" width="304" height="34" rx="6" fill="#E7F3EB" stroke="#2D7A47" strokeWidth="1.25" />
      <rect x="8" y="58" width="304" height="38" rx="6" fill="#F4EBE4" stroke="#75503B" strokeWidth="1.25" />
      <rect x="8" y="104" width="304" height="34" rx="6" fill="#F3EFE4" stroke="#C7BBA6" strokeWidth="1.25" />

      <text x="22" y="37" fill="#14452F" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
        1. Organic Mulch &amp; Compost Layer — Moisture Retention
      </text>
      <text x="22" y="81" fill="#5D3E2E" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
        2. Living Topsoil — Roots, Earthworms &amp; Biofertilizers
      </text>
      <text x="22" y="125" fill="#4B554E" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="500">
        3. Mineral Subsoil — Drainage &amp; Lab Soil Test Baseline
      </text>
    </svg>
  );
}
