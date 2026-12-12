import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bug,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  Info,
  Leaf,
  Microscope,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { CropAdvisoryResult } from '../types';

interface AnalysisResultCardsProps {
  result: CropAdvisoryResult;
  analysisDate?: string;
  databaseNote?: string;
  embeddedInDashboard?: boolean;
}

export function AnalysisResultCards({
  result,
  analysisDate,
  databaseNote,
  embeddedInDashboard = false,
}: AnalysisResultCardsProps) {
  const { openFertilizerWithContext } = useApp();

  const fertilizers = Array.isArray(result.recommendedFertilizers)
    ? result.recommendedFertilizers
    : [];
  const howToUseSteps = Array.isArray(result.howToUseSteps) ? result.howToUseSteps : [];
  const organicFertilizers = Array.isArray(result.organicFertilizers)
    ? result.organicFertilizers
    : [];
  const ipmSteps = Array.isArray(result.pestAndDiseaseManagement)
    ? result.pestAndDiseaseManagement
    : [];
  const preventiveList = Array.isArray(result.preventiveMeasures)
    ? result.preventiveMeasures
    : [];
  const precautions = Array.isArray(result.safetyPrecautions) ? result.safetyPrecautions : [];

  const handleOpenFertilizerAdvisor = () => {
    const issueLabel = [
      result.diseaseName && result.diseaseName !== 'None specified' ? result.diseaseName : '',
      result.pestName && result.pestName !== 'None specified' ? result.pestName : '',
    ]
      .filter(Boolean)
      .join(' & ');

    openFertilizerWithContext(
      {
        cropName: result.cropName || 'Tomato',
        problem: issueLabel || 'General Nutrient Imbalance',
        sourceLabel: 'Imported from Disease & Pest Fertilizer Advisor',
      },
      embeddedInDashboard
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Summary Strip */}
      <div className="bg-white border border-[#E6DFCE] rounded-2xl p-6 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#EFEAE0] pb-3">
          <div>
            <p className="text-xs font-medium text-[#6D4C3D]">
              Crop: {result.cropName}
              {result.diseaseName && result.diseaseName !== 'None specified'
                ? ` · Disease: ${result.diseaseName}`
                : ''}
              {result.pestName && result.pestName !== 'None specified'
                ? ` · Pest: ${result.pestName}`
                : ''}
            </p>
            <h3 className="font-display text-xl font-bold text-[#14452F] mt-1">
              Crop Recovery &amp; Nutrition Overview
            </h3>
          </div>
          {analysisDate && (
            <span className="text-xs font-mono tabular-nums text-[#6B776F]">
              Generated {new Date(analysisDate).toLocaleString()}
            </span>
          )}
        </div>
        <p className="text-sm text-[#314439] leading-relaxed">{result.problemSummary}</p>
      </div>

      {/* Soil Testing Recommendation Notice */}
      {result.soilTestingRequired && (
        <div className="bg-[#E7F3EB] border border-[#BBDAC5] rounded-2xl p-5 flex items-start gap-3.5">
          <Microscope className="w-5 h-5 text-[#14452F] shrink-0 mt-0.5" />
          <div className="text-sm text-[#173626]">
            <p className="font-semibold text-[#14452F]">Laboratory Soil Testing Recommended</p>
            <p className="mt-1 leading-relaxed">
              Before applying synthetic fertilizers in large quantities, confirm soil nutrient
              levels using a certified Soil Health Card or local agricultural extension office.
            </p>
          </div>
        </div>
      )}

      {/* Section 1: Which Fertilizers to Use */}
      <section className="bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEAE0] pb-3">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="w-5 h-5 text-[#14452F]" />
            <h3 className="font-display text-xl font-bold text-[#14452F]">
              1. Which Fertilizers to Use
            </h3>
          </div>
          <button
            type="button"
            onClick={handleOpenFertilizerAdvisor}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2D7A47] hover:text-[#14452F]"
          >
            Compare in Fertilizer Catalog
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {fertilizers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fertilizers.map((fert, idx) => (
              <article
                key={`${fert.name}-${idx}`}
                className="bg-[#FAF8F3] border border-[#EAE4D6] rounded-xl p-5 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-[#14452F]">{fert.name}</h4>
                  <span className="text-xs font-medium text-[#6D4C3D] shrink-0">{fert.type}</span>
                </div>
                <p className="text-xs font-semibold text-[#2D7A47]">
                  Nutrients: {fert.nutrientsSupplied}
                </p>
                <p className="text-sm text-[#3C4F43] leading-relaxed">
                  <strong className="text-[#14452F]">Why it helps: </strong>
                  {fert.whyRecommended}
                </p>
                <p className="text-sm text-[#3C4F43] leading-relaxed pt-2 border-t border-[#E6DFCE]">
                  <strong className="text-[#14452F]">How to use: </strong>
                  {fert.howToUse}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#54675B]">
            Prioritize organic soil conditioning and balanced nutrition guided by a Soil Health
            Card.
          </p>
        )}
      </section>

      {/* Section 2: Step-by-Step How to Use Guide */}
      <section className="bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-2.5 border-b border-[#EFEAE0] pb-3">
          <ClipboardList className="w-5 h-5 text-[#2D7A47]" />
          <h3 className="font-display text-xl font-bold text-[#14452F]">
            2. How to Apply (Step-by-Step)
          </h3>
        </div>
        {howToUseSteps.length > 0 ? (
          <ol className="space-y-2.5 text-sm text-[#314439]">
            {howToUseSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="font-mono tabular-nums text-xs font-semibold text-[#14452F] bg-[#E7F3EB] rounded-md px-2 py-0.5 shrink-0 mt-0.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sm text-[#54675B]">
            Apply fertilizers into moist soil near the root zone and follow verified product label
            instructions.
          </p>
        )}
      </section>

      {/* Section 3: Recommended Organic Fertilizers */}
      <section className="bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-7 space-y-5">
        <div className="flex items-center gap-2.5 border-b border-[#EFEAE0] pb-3">
          <Leaf className="w-5 h-5 text-[#2D7A47]" />
          <h3 className="font-display text-xl font-bold text-[#14452F]">
            3. Recommended Organic Fertilizers
          </h3>
        </div>
        {organicFertilizers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {organicFertilizers.map((org, idx) => (
              <article
                key={`${org.name}-${idx}`}
                className="bg-[#E7F3EB]/45 border border-[#C8E0D0] rounded-xl p-5 space-y-2.5"
              >
                <h4 className="font-display text-base font-bold text-[#14452F]">{org.name}</h4>
                <p className="text-sm text-[#314439] leading-relaxed">
                  <strong className="text-[#14452F]">Benefits: </strong>
                  {org.benefits}
                </p>
                <p className="text-sm text-[#314439] leading-relaxed pt-2 border-t border-[#CBE0D3]">
                  <strong className="text-[#14452F]">How to apply: </strong>
                  {org.howToUse}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#54675B]">
            Incorporate well-decomposed vermicompost, farmyard manure, compost, or neem cake around
            the root zone.
          </p>
        )}
      </section>

      {/* Section 4 & 5: Pest/Disease Care + Preventive Measures */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <article className="bg-white border border-[#E6DFCE] rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <Bug className="w-5 h-5 text-[#75503B]" />
            <h3 className="font-display text-lg font-bold text-[#14452F]">
              4. Disease &amp; Pest Management (IPM)
            </h3>
          </div>
          {ipmSteps.length > 0 ? (
            <ul className="space-y-2 text-sm text-[#314439]">
              {ipmSteps.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2D7A47] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#54675B]">
              Scout fields regularly and prioritize neem-based or biological controls first.
            </p>
          )}
        </article>

        <article className="bg-white border border-[#E6DFCE] rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#14452F]" />
            <h3 className="font-display text-lg font-bold text-[#14452F]">
              5. Preventive Care
            </h3>
          </div>
          {preventiveList.length > 0 ? (
            <ul className="space-y-2 text-sm text-[#314439]">
              {preventiveList.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2D7A47] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#54675B]">
              Practice crop rotation, clean drainage, and balanced organic soil fertility.
            </p>
          )}
        </article>
      </div>

      {/* Safety Precautions & Notes */}
      <div className="bg-[#F4EBE4] border border-[#DFCBB9] rounded-2xl p-5 space-y-3 text-sm text-[#4A3224]">
        <div className="flex items-center gap-2 font-semibold text-[#5D3E2E]">
          <AlertTriangle className="w-4 h-4" />
          <span>Safety Precautions &amp; Responsible Usage</span>
        </div>
        {precautions.length > 0 && (
          <ul className="space-y-1 text-xs leading-relaxed">
            {precautions.map((item, idx) => (
              <li key={idx}>• {item}</li>
            ))}
          </ul>
        )}
        <div className="pt-2 border-t border-[#DFCBB9] flex items-start gap-2 text-xs">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#75503B]" />
          <div className="space-y-1">
            <p className="leading-relaxed">{result.additionalNotes}</p>
            {databaseNote && <p className="text-[#5D3E2E] font-medium">Storage: {databaseNote}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
