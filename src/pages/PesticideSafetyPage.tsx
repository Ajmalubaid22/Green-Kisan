import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { api } from '../services/api';
import type { SafetySection } from '../types';

export function PesticideSafetyPage() {
  const [sections, setSections] = useState<SafetySection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .getPesticideSafety()
      .then((res) => {
        if (active) setSections(res.data);
      })
      .catch(() => {
        if (active) setSections([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-10">
      <div className="max-w-3xl space-y-3">
        <p className="text-sm font-semibold text-[#6D4C3D]">Pesticide Safety &amp; Stewardship</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#14452F]">
          Protect Farmer Health, Soil Life, Pollinators &amp; Harvest Quality
        </h1>
        <p className="text-base text-[#495C50] leading-relaxed">
          GreenKisan encourages reducing unnecessary chemical sprays through Integrated Pest
          Management. Whenever a registered crop protection product is necessary, strictly follow
          the safety practices below and the official product label.
        </p>
      </div>

      {/* Prominent Zero-Dosage-Guessing Notice */}
      <div className="bg-[#F4EBE4] border border-[#DFCBB9] rounded-2xl p-6 flex items-start gap-4">
        <AlertTriangle className="w-6 h-6 text-[#75503B] shrink-0 mt-0.5" />
        <div className="space-y-1.5 text-sm text-[#4A3224]">
          <h2 className="font-display text-base font-bold text-[#5D3E2E]">
            Important Safety Notice on Application Rates
          </h2>
          <p className="leading-relaxed">
            GreenKisan intentionally does not display guessed or generic chemical dosages or spray
            dilution rates. Approved formulations, crop registrations, and waiting periods vary by
            product and region—always follow the verified manufacturer label and your local
            agricultural extension officer&apos;s prescription.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm text-[#54675B]">
          Loading pesticide safety guidelines...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((section, idx) => (
            <article
              key={section.id}
              className="bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-7 space-y-4"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#EFEAE0] pb-3">
                <div>
                  <span className="font-mono text-xs text-[#6D4C3D]">
                    {String(idx + 1).padStart(2, '0')}. Safety Standard
                  </span>
                  <h2 className="font-display text-xl font-bold text-[#14452F] mt-1">
                    {section.title}
                  </h2>
                </div>
                <ShieldAlert className="w-5 h-5 text-[#75503B] shrink-0 mt-1" />
              </div>

              <p className="text-sm text-[#3C4F43] leading-relaxed">{section.summary}</p>

              <ul className="space-y-2 text-sm text-[#314439]">
                {section.keyRules.map((rule, rIdx) => (
                  <li key={rIdx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2D7A47] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
