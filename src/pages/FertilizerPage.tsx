import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  Leaf,
  Loader2,
  Search,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api, ApiError } from '../services/api';
import type { FertilizerRecord, GeneratedRecommendation } from '../types';

const CROPS = [
  'Rice',
  'Wheat',
  'Tomato',
  'Potato',
  'Maize',
  'Cotton',
  'Sugarcane',
  'Ragi',
  'Groundnut',
  'Chilli',
];

const GROWTH_STAGES = [
  'Land Preparation / Basal',
  'Seed Treatment',
  'Seedling Establishment',
  'Vegetative Growth',
  'Tillering / Branching',
  'Flowering & Fruiting',
  'Tuber / Grain Filling',
];

const COMMON_PROBLEMS = [
  'Nitrogen Deficiency (Yellowing Older Leaves)',
  'Phosphorus Deficiency (Weak Roots / Purplish Leaves)',
  'Potassium Deficiency (Scorched Leaf Edges)',
  'Soil Health Decline / Low Organic Carbon',
  'General Nutrient Imbalance',
  'Organic Transition Plan',
  'Soil Nematodes & Root Pests',
];

export function FertilizerPage({ embedded = false }: { embedded?: boolean }) {
  const { fertilizerPrefill, clearFertilizerPrefill } = useApp();

  const [fertilizers, setFertilizers] = useState<FertilizerRecord[]>([]);
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [catalogSearch, setCatalogSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const [cropName, setCropName] = useState('Tomato');
  const [growthStage, setGrowthStage] = useState('Vegetative Growth');
  const [problem, setProblem] = useState(COMMON_PROBLEMS[0]);
  const [soilInfo, setSoilInfo] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [recommendation, setRecommendation] = useState<GeneratedRecommendation | null>(null);
  const [recommendationNotice, setRecommendationNotice] = useState<string | null>(null);
  const [prefillBanner, setPrefillBanner] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoadingCatalog(true);
    api
      .getFertilizers()
      .then((res) => {
        if (active) setFertilizers(res.data);
      })
      .catch(() => {
        if (active) setFertilizers([]);
      })
      .finally(() => {
        if (active) setLoadingCatalog(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (fertilizerPrefill) {
      setCropName(fertilizerPrefill.cropName || 'Tomato');
      setProblem(fertilizerPrefill.problem || COMMON_PROBLEMS[0]);
      setPrefillBanner(
        fertilizerPrefill.sourceLabel ||
          `Pre-filled from Disease & Pest Advisor for ${fertilizerPrefill.cropName}`
      );
      clearFertilizerPrefill();
    }
  }, [fertilizerPrefill, clearFertilizerPrefill]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);

    try {
      const response = await api.createRecommendation({
        cropName: cropName.trim(),
        growthStage,
        problem: problem.trim(),
        soilInfo: soilInfo.trim(),
      });
      setRecommendation(response.data);
      setRecommendationNotice(response.message);
    } catch (err) {
      setFormError(
        err instanceof ApiError
          ? err.message
          : 'Could not generate fertilizer recommendation.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const filteredCatalog = fertilizers.filter((item) => {
    const matchesCategory =
      categoryFilter === 'all' ||
      (categoryFilter === 'organic' &&
        (item.category.toLowerCase().includes('organic') ||
          item.category.toLowerCase().includes('biofertilizer'))) ||
      (categoryFilter === 'synthetic' && item.category.toLowerCase().includes('synthetic'));

    const q = catalogSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      [item.name, item.category, item.nutrientsSupplied, ...item.benefits]
        .join(' ')
        .toLowerCase()
        .includes(q);

    return matchesCategory && matchesSearch;
  });

  const containerClass = embedded
    ? 'space-y-8'
    : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-12';

  return (
    <div className={containerClass}>
      {/* Page Header */}
      <div className="max-w-3xl space-y-2.5">
        <p className="text-sm font-semibold text-[#2D7A47]">Fertilizer Recommendations</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#14452F]">
          Balanced Crop Nutrition &amp; Organic Soil Alternatives
        </h1>
        <p className="text-base text-[#495C50] leading-relaxed">
          Select your crop, growth stage, and observed symptom to review suitable nutrient sources,
          organic alternatives, and safety precautions. GreenKisan never invents application
          dosages—always verify exact rates with a Soil Health Card.
        </p>
      </div>

      {/* Connected Disease & Pest Advisor Pre-fill Banner */}
      {prefillBanner && (
        <div className="bg-[#E7F3EB] border border-[#BBDAC5] rounded-2xl p-4 flex items-center justify-between gap-4 text-sm text-[#14452F]">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#2D7A47] shrink-0" />
            <span>
              <strong>Connected from Disease &amp; Pest Advisor:</strong> {prefillBanner}. Click{' '}
              <strong>Get Fertilizer Guidance</strong> below to generate matched inputs.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPrefillBanner(null)}
            className="text-xs font-semibold underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Interactive Advisor Form */}
      <section className="bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5">
          <FlaskConical className="w-5 h-5 text-[#2D7A47]" />
          <h2 className="font-display text-xl font-bold text-[#14452F]">
            Tailored Nutrition Advisor
          </h2>
        </div>

        <form onSubmit={handleGenerate} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="fert-crop"
                className="block text-sm font-medium text-[#14452F] mb-1.5"
              >
                Crop Name
              </label>
              <input
                id="fert-crop"
                list="greenkisan-crop-options"
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl text-[#17261E] focus:outline-none focus:border-[#2D7A47] focus:bg-white"
              />
              <datalist id="greenkisan-crop-options">
                {CROPS.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>

            <div>
              <label
                htmlFor="fert-stage"
                className="block text-sm font-medium text-[#14452F] mb-1.5"
              >
                Growth Stage
              </label>
              <select
                id="fert-stage"
                value={growthStage}
                onChange={(e) => setGrowthStage(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl text-[#17261E] focus:outline-none focus:border-[#2D7A47] focus:bg-white"
              >
                {GROWTH_STAGES.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="fert-problem"
                className="block text-sm font-medium text-[#14452F] mb-1.5"
              >
                Problem Type / Nutrition Goal
              </label>
              <input
                id="fert-problem"
                list="greenkisan-problem-options"
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl text-[#17261E] focus:outline-none focus:border-[#2D7A47] focus:bg-white"
              />
              <datalist id="greenkisan-problem-options">
                {COMMON_PROBLEMS.map((p) => (
                  <option key={p} value={p} />
                ))}
              </datalist>
            </div>

            <div>
              <label
                htmlFor="fert-soil"
                className="block text-sm font-medium text-[#14452F] mb-1.5"
              >
                Soil Information (optional — e.g., sandy loam, pH 6.5, low carbon)
              </label>
              <input
                id="fert-soil"
                type="text"
                value={soilInfo}
                onChange={(e) => setSoilInfo(e.target.value)}
                placeholder="Leave blank if no soil test report is available"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl text-[#17261E] focus:outline-none focus:border-[#2D7A47] focus:bg-white"
              />
            </div>
          </div>

          {formError && (
            <p
              role="alert"
              className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-4 py-2.5"
            >
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#14452F] hover:bg-[#1C5A3E] disabled:opacity-60 rounded-xl transition-colors"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Preparing Guidance...
              </>
            ) : (
              'Get Fertilizer Guidance'
            )}
          </button>
        </form>

        {/* Generated Recommendation Output */}
        {recommendation && (
          <div className="mt-6 pt-6 border-t border-[#E6DFCE] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-[#14452F]">
                Guidance for {recommendation.cropName} · {recommendation.growthStage}
              </h3>
              <span className="text-xs font-mono text-[#6B776F]">
                {recommendation.problem}
              </span>
            </div>

            <p className="text-sm text-[#314439] leading-relaxed bg-[#FAF8F3] border border-[#EAE4D6] rounded-xl p-4">
              {recommendation.recommendationSummary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommendation.recommendedFertilizers.map((fert) => (
                <div
                  key={fert.id}
                  className="bg-[#FAF8F3] border border-[#E6DFCE] rounded-xl p-5 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display font-bold text-[#14452F]">{fert.name}</h4>
                    <span className="text-xs text-[#6D4C3D] shrink-0">{fert.category}</span>
                  </div>
                  <p className="text-xs font-medium text-[#2D7A47]">{fert.nutrientsSupplied}</p>
                  <p className="text-xs text-[#495C50] leading-relaxed">
                    {fert.generalUsageInstructions}
                  </p>
                  <p className="text-xs text-[#5D3E2E]">
                    <strong>Organic Alternatives:</strong> {fert.organicAlternatives.join(', ')}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-[#F4EBE4] border border-[#DFCBB9] rounded-xl p-4 space-y-2 text-xs text-[#4A3224]">
              <div className="flex items-center gap-2 font-semibold text-[#5D3E2E]">
                <AlertTriangle className="w-4 h-4" />
                <span>Safety &amp; Soil Testing Precautions</span>
              </div>
              <ul className="space-y-1">
                {recommendation.precautions.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
              {recommendationNotice && (
                <p className="pt-2 border-t border-[#DFCBB9] text-[#5D3E2E]">
                  {recommendationNotice}
                </p>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Complete 9-Fertilizer Reference Library */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#14452F]">
              Fertilizer &amp; Organic Soil Input Reference ({filteredCatalog.length})
            </h2>
            <p className="text-sm text-[#495C50] mt-1">
              Compare Urea, DAP, NPK, Potash, Vermicompost, Farmyard Manure, Compost, Neem Cake, and
              Biofertilizers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#6B776F] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={catalogSearch}
                onChange={(e) => setCatalogSearch(e.target.value)}
                placeholder="Search fertilizer..."
                aria-label="Search fertilizers"
                className="pl-9 pr-3.5 py-2 text-sm bg-white border border-[#DCD4C0] rounded-xl focus:outline-none focus:border-[#2D7A47]"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#EFEAE0] rounded-xl">
              {[
                { id: 'all', label: 'All' },
                { id: 'organic', label: 'Organic & Bio' },
                { id: 'synthetic', label: 'Synthetic' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    categoryFilter === tab.id
                      ? 'bg-white text-[#14452F]'
                      : 'text-[#495C50] hover:text-[#14452F]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loadingCatalog ? (
          <div className="py-12 text-center text-sm text-[#54675B]">
            Loading fertilizer reference guide...
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredCatalog.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#E6DFCE] rounded-2xl p-6 space-y-4"
              >
                <div className="border-b border-[#EFEAE0] pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#14452F]">{item.name}</h3>
                    <span className="text-xs font-medium text-[#6D4C3D]">{item.category}</span>
                  </div>
                  <p className="text-sm font-medium text-[#2D7A47] mt-1">
                    Nutrients Supplied: {item.nutrientsSupplied}
                  </p>
                </div>

                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-xs font-semibold text-[#14452F] mb-1">Key Benefits</p>
                    <ul className="space-y-1 text-[#3C4F43]">
                      {item.benefits.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#2D7A47] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#14452F] mb-1">
                      General Usage Instructions
                    </p>
                    <p className="text-[#495C50] leading-relaxed">
                      {item.generalUsageInstructions}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#2D7A47] flex items-center gap-1.5 mb-1">
                      <Leaf className="w-3.5 h-3.5" />
                      Organic Alternatives
                    </p>
                    <p className="text-[#3C4F43]">{item.organicAlternatives.join(' · ')}</p>
                  </div>

                  <div className="pt-2 border-t border-[#EFEAE0]">
                    <p className="text-xs font-semibold text-[#5D3E2E] mb-1">Safety Precautions</p>
                    <ul className="space-y-1 text-xs text-[#5D3E2E]">
                      {item.safetyPrecautions.map((p, idx) => (
                        <li key={idx}>• {p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
