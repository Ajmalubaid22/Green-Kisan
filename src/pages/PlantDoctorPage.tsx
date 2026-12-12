import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Bug,
  FlaskConical,
  Leaf,
  Loader2,
  Microscope,
  RotateCcw,
} from 'lucide-react';
import { AnalysisResultCards } from '../components/AnalysisResultCards';
import { api, ApiError } from '../services/api';
import type { AdvisoryResponse } from '../types';

const QUICK_CROPS = [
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

const QUICK_DISEASES = [
  'Early Blight',
  'Late Blight',
  'Rice Blast',
  'Yellow Rust',
  'Powdery Mildew',
  'Tikka Leaf Spot',
  'Leaf Curl Virus',
  'Bacterial Wilt',
];

const QUICK_PESTS = [
  'Aphids',
  'Whitefly',
  'Fall Armyworm',
  'Yellow Stem Borer',
  'Thrips',
  'Spider Mites',
  'Fruit Borer',
  'Pink Bollworm',
];

const GROWTH_STAGES = [
  '',
  'Land Preparation / Basal',
  'Seedling Stage',
  'Vegetative Growth',
  'Tillering / Branching',
  'Flowering & Fruiting',
  'Grain / Tuber Filling',
];

export function PlantDoctorPage({ embedded = false }: { embedded?: boolean }) {
  const [cropName, setCropName] = useState('');
  const [diseaseName, setDiseaseName] = useState('');
  const [pestName, setPestName] = useState('');
  const [growthStage, setGrowthStage] = useState('');
  const [notes, setNotes] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [advisoryResponse, setAdvisoryResponse] = useState<AdvisoryResponse | null>(null);
  const [geminiReady, setGeminiReady] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    api
      .getHealth()
      .then((res) => {
        if (active) setGeminiReady(res.geminiConfigured);
      })
      .catch(() => {
        if (active) setGeminiReady(null);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleReset = () => {
    setCropName('');
    setDiseaseName('');
    setPestName('');
    setGrowthStage('');
    setNotes('');
    setErrorMessage(null);
    setErrorCode(null);
    setAdvisoryResponse(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!diseaseName.trim() && !pestName.trim()) {
      setErrorMessage('Please type a disease name, a pest name, or both to get recommendations.');
      return;
    }

    setErrorMessage(null);
    setErrorCode(null);
    setIsLoading(true);

    try {
      const response = await api.diagnoseDiseasePest({
        cropName: cropName.trim() || undefined,
        diseaseName: diseaseName.trim() || undefined,
        pestName: pestName.trim() || undefined,
        growthStage: growthStage || undefined,
        notes: notes.trim() || undefined,
      });

      if (!response || !response.data || !Array.isArray(response.data.recommendedFertilizers)) {
        throw new ApiError(
          'Received an incomplete advisory response from the server. Please try again.',
          502
        );
      }

      setAdvisoryResponse(response);
    } catch (err) {
      if (err instanceof ApiError) {
        setErrorMessage(err.message);
        setErrorCode(err.code || null);
      } else {
        setErrorMessage(
          'Could not generate fertilizer recommendations right now. Please check your connection and try again.'
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const containerClass = embedded
    ? 'space-y-8'
    : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-10';

  return (
    <div className={containerClass}>
      {/* Page Heading */}
      <div className="max-w-3xl space-y-2.5">
        <p className="text-sm font-semibold text-[#2D7A47]">
          AI Disease &amp; Pest Fertilizer Advisor
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#14452F]">
          Enter Disease &amp; Pest Name for Fertilizer &amp; Organic Guidance
        </h1>
        <p className="text-base text-[#495C50] leading-relaxed">
          Type the crop disease name, pest name, or both. GreenKisan tells you which fertilizers to
          use, explains step-by-step how to apply them safely, and recommends suitable organic
          fertilizers for healthy recovery.
        </p>
      </div>

      {geminiReady === false && (
        <div
          role="alert"
          className="bg-[#FEF2F2] border border-[#FECACA] rounded-2xl p-5 flex items-start gap-3.5 text-sm text-[#7F1D1D]"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#DC2626]" />
          <div>
            <p className="font-semibold">Gemini API Key Not Configured on Backend</p>
            <p className="mt-1 leading-relaxed">
              Configure <code className="font-mono">GEMINI_API_KEY</code> in Settings &gt; Secrets
              or <code className="font-mono">.env</code> to run live AI fertilizer recommendations.
            </p>
          </div>
        </div>
      )}

      {/* Disease & Pest Input Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-8 space-y-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Disease Name */}
          <div className="space-y-2.5">
            <label
              htmlFor="advisor-disease"
              className="flex items-center gap-2 text-sm font-semibold text-[#14452F]"
            >
              <Microscope className="w-4 h-4 text-[#75503B]" />
              Disease Name
            </label>
            <input
              id="advisor-disease"
              type="text"
              value={diseaseName}
              onChange={(e) => setDiseaseName(e.target.value)}
              placeholder="e.g., Early Blight, Rice Blast, Yellow Rust, Powdery Mildew..."
              className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl text-[#17261E] focus:outline-none focus:border-[#2D7A47] focus:bg-white"
            />
            <div className="flex flex-wrap gap-1.5">
              {QUICK_DISEASES.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDiseaseName(d)}
                  className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                    diseaseName.toLowerCase() === d.toLowerCase()
                      ? 'bg-[#14452F] text-white border-[#14452F]'
                      : 'bg-[#FAF8F3] text-[#314439] border-[#E6DFCE] hover:border-[#2D7A47]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Pest Name */}
          <div className="space-y-2.5">
            <label
              htmlFor="advisor-pest"
              className="flex items-center gap-2 text-sm font-semibold text-[#14452F]"
            >
              <Bug className="w-4 h-4 text-[#75503B]" />
              Pest Name
            </label>
            <input
              id="advisor-pest"
              type="text"
              value={pestName}
              onChange={(e) => setPestName(e.target.value)}
              placeholder="e.g., Aphids, Whitefly, Fall Armyworm, Stem Borer, Thrips..."
              className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl text-[#17261E] focus:outline-none focus:border-[#2D7A47] focus:bg-white"
            />
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PESTS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPestName(p)}
                  className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                    pestName.toLowerCase() === p.toLowerCase()
                      ? 'bg-[#14452F] text-white border-[#14452F]'
                      : 'bg-[#FAF8F3] text-[#314439] border-[#E6DFCE] hover:border-[#2D7A47]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Crop Name & Growth Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-[#EFEAE0]">
          <div className="lg:col-span-7 space-y-2.5">
            <label
              htmlFor="advisor-crop"
              className="flex items-center gap-2 text-sm font-semibold text-[#14452F]"
            >
              <Leaf className="w-4 h-4 text-[#2D7A47]" />
              Crop Name (optional, makes advice more accurate)
            </label>
            <input
              id="advisor-crop"
              type="text"
              value={cropName}
              onChange={(e) => setCropName(e.target.value)}
              placeholder="e.g., Tomato, Rice, Cotton, Wheat, Chilli..."
              className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl text-[#17261E] focus:outline-none focus:border-[#2D7A47] focus:bg-white"
            />
            <div className="flex flex-wrap gap-1.5">
              {QUICK_CROPS.map((crop) => (
                <button
                  key={crop}
                  type="button"
                  onClick={() => setCropName(crop)}
                  className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                    cropName.toLowerCase() === crop.toLowerCase()
                      ? 'bg-[#2D7A47] text-white border-[#2D7A47]'
                      : 'bg-[#FAF8F3] text-[#314439] border-[#E6DFCE] hover:border-[#2D7A47]'
                  }`}
                >
                  {crop}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            <label
              htmlFor="advisor-stage"
              className="block text-sm font-semibold text-[#14452F]"
            >
              Crop Growth Stage (optional)
            </label>
            <select
              id="advisor-stage"
              value={growthStage}
              onChange={(e) => setGrowthStage(e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl text-[#17261E] focus:outline-none focus:border-[#2D7A47] focus:bg-white"
            >
              {GROWTH_STAGES.map((stage) => (
                <option key={stage || 'any'} value={stage}>
                  {stage || 'Select growth stage (optional)'}
                </option>
              ))}
            </select>

            <textarea
              id="advisor-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional notes: soil type, recent rain, yellowing leaves..."
              aria-label="Optional field notes"
              className="w-full px-3.5 py-2 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl text-[#17261E] focus:outline-none focus:border-[#2D7A47] focus:bg-white resize-y"
            />
          </div>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-4 flex items-start gap-3 text-sm text-[#991B1B]"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">
                {errorCode === 'GEMINI_CONFIGURATION_ERROR'
                  ? 'AI Service Notice'
                  : 'Unable to Generate Advice'}
              </p>
              <p className="mt-0.5 leading-relaxed">{errorMessage}</p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={isLoading || (!diseaseName.trim() && !pestName.trim())}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#14452F] hover:bg-[#1C5A3E] disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition-colors"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Preparing Fertilizer &amp; Organic Plan...
              </>
            ) : (
              <>
                <FlaskConical className="w-4 h-4" />
                Get Fertilizer &amp; Organic Recommendations
              </>
            )}
          </button>

          {(cropName || diseaseName || pestName || notes || advisoryResponse) && (
            <button
              type="button"
              onClick={handleReset}
              disabled={isLoading}
              className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium text-[#44564B] hover:text-[#14452F] border border-[#DCD4C0] rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Clear Form
            </button>
          )}
        </div>
      </form>

      {/* Structured Advisory Results */}
      {advisoryResponse?.data && (
        <section aria-label="Fertilizer and Organic Recommendations" className="pt-2">
          <h2 className="font-display text-2xl font-bold text-[#14452F] mb-5">
            Recommended Fertilizer &amp; Organic Plan
          </h2>
          <AnalysisResultCards
            result={advisoryResponse.data}
            analysisDate={advisoryResponse.analysisDate}
            databaseNote={advisoryResponse.databaseStatus?.note}
            embeddedInDashboard={embedded}
          />
        </section>
      )}
    </div>
  );
}
