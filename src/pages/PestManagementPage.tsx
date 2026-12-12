import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bug,
  CheckCircle2,
  Leaf,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import type { PestDiseaseGuide } from '../types';

const CROP_FILTERS = [
  'all',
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

export function PestManagementPage({ embedded = false }: { embedded?: boolean }) {
  const { navigate, setDashboardTab } = useApp();
  const [selectedCrop, setSelectedCrop] = useState('all');
  const [symptomInput, setSymptomInput] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [guides, setGuides] = useState<PestDiseaseGuide[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .getPests({ crop: selectedCrop, symptom: symptomInput, type: typeFilter })
      .then((res) => {
        if (active) setGuides(res.data);
      })
      .catch(() => {
        if (active) setGuides([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedCrop, symptomInput, typeFilter]);

  const openPlantDoctor = () => {
    if (embedded) {
      setDashboardTab('plant-doctor');
    } else {
      navigate('plant-doctor');
    }
  };

  const containerClass = embedded
    ? 'space-y-6'
    : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8';

  return (
    <div className={containerClass}>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-3xl space-y-2.5">
          <p className="text-sm font-semibold text-[#2D7A47]">Pest &amp; Disease Management</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#14452F]">
            Symptom Lookup, Biological Control &amp; Integrated Pest Management
          </h1>
          <p className="text-base text-[#495C50] leading-relaxed">
            Filter by crop and describe visible damage (such as curling, holes, honeydew, spots, or
            webbing) to review preventive and biological controls before considering any spray.
          </p>
        </div>

        <button
          type="button"
          onClick={openPlantDoctor}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#14452F] hover:bg-[#1C5A3E] rounded-xl transition-colors whitespace-nowrap shrink-0 self-start"
        >
          <Bug className="w-4 h-4" />
          Get Fertilizer &amp; Organic Advice
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Crop & Symptom Filter Controls */}
      <div className="bg-white border border-[#E6DFCE] rounded-2xl p-5 grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-3">
          <label htmlFor="pest-crop" className="block text-xs font-semibold text-[#14452F] mb-1.5">
            Select Crop
          </label>
          <select
            id="pest-crop"
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl text-[#17261E] focus:outline-none focus:border-[#2D7A47]"
          >
            {CROP_FILTERS.map((crop) => (
              <option key={crop} value={crop}>
                {crop === 'all' ? 'All Crops' : crop}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-6">
          <label
            htmlFor="pest-symptom"
            className="block text-xs font-semibold text-[#14452F] mb-1.5"
          >
            Enter Visible Symptoms
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-[#6B776F] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="pest-symptom"
              type="text"
              value={symptomInput}
              onChange={(e) => setSymptomInput(e.target.value)}
              placeholder="e.g., leaf curl, white flies, holes in whorl, brown ring spots..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl text-[#17261E] focus:outline-none focus:border-[#2D7A47] focus:bg-white"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <span className="block text-xs font-semibold text-[#14452F] mb-1.5">Issue Type</span>
          <div className="flex items-center gap-1 p-1 bg-[#EFEAE0] rounded-xl">
            {['all', 'Pest', 'Disease'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  typeFilter === t
                    ? 'bg-white text-[#14452F]'
                    : 'text-[#495C50] hover:text-[#14452F]'
                }`}
              >
                {t === 'all' ? 'All' : t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results List */}
      {loading ? (
        <div className="py-12 text-center text-sm text-[#54675B]">
          Matching pest &amp; disease guides...
        </div>
      ) : guides.length === 0 ? (
        <div className="bg-white border border-[#E6DFCE] rounded-2xl p-10 text-center space-y-3">
          <p className="font-display text-lg font-bold text-[#14452F]">
            No exact text match found
          </p>
          <p className="text-sm text-[#54675B] max-w-md mx-auto">
            Try fewer keywords or enter the pest or disease name in our Disease &amp; Pest Advisor
            for tailored fertilizer and organic recommendations.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCrop('all');
              setSymptomInput('');
              setTypeFilter('all');
            }}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#14452F] rounded-xl"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {guides.map((guide) => (
            <article
              key={guide.id}
              className="bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-7 space-y-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EFEAE0] pb-4">
                <div className="flex items-center gap-2.5">
                  <Bug className="w-5 h-5 text-[#75503B]" />
                  <h2 className="font-display text-xl font-bold text-[#14452F]">{guide.name}</h2>
                </div>
                <span className="text-xs font-medium text-[#6D4C3D]">
                  {guide.type} · Common in: {guide.affectedCrops.join(', ')}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="space-y-2">
                  <h3 className="font-semibold text-[#14452F]">Visible Symptoms</h3>
                  <ul className="space-y-1.5 text-[#3C4F43]">
                    {guide.visibleSymptoms.map((s, idx) => (
                      <li key={idx}>• {s}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-semibold text-[#14452F] flex items-center gap-1.5">
                    <Leaf className="w-4 h-4 text-[#2D7A47]" />
                    Biological Control
                  </h3>
                  <ul className="space-y-1.5 text-[#3C4F43]">
                    {guide.biologicalControl.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#2D7A47] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-semibold text-[#14452F]">Preventive Measures</h3>
                  <ul className="space-y-1.5 text-[#3C4F43]">
                    {guide.preventiveMeasures.map((p, idx) => (
                      <li key={idx}>• {p}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-semibold text-[#14452F] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#2D7A47]" />
                    Integrated Pest Management (IPM)
                  </h3>
                  <ul className="space-y-1.5 text-[#3C4F43]">
                    {guide.ipmSteps.map((step, idx) => (
                      <li key={idx}>• {step}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-[#FAF8F3] border border-[#EAE4D6] rounded-xl p-4 text-xs text-[#4A3224]">
                <strong className="text-[#5D3E2E]">Responsible Treatment Guidance: </strong>
                {guide.responsibleTreatmentGuidance}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
