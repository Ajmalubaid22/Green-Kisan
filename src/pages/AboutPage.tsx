import React from 'react';
import { ArrowRight, CheckCircle2, Leaf, Microscope, ShieldCheck, Sprout } from 'lucide-react';
import { SoilCycleDiagram } from '../components/BotanicalVisuals';
import { useApp } from '../context/AppContext';

const PILLARS = [
  {
    icon: Microscope,
    title: 'Disease & Pest Fertilizer Guidance',
    text: 'Type any crop disease or pest name to get clear guidance on which fertilizers support recovery, step-by-step application instructions, and recommended organic fertilizers.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Invented Chemical Dosages',
    text: 'GreenKisan never fabricates fertilizer application weights or pesticide spray ratios. We direct farmers to verified product labels, laboratory Soil Health Cards, and certified agricultural officers.',
  },
  {
    icon: Leaf,
    title: 'Organic & Ecological Priority',
    text: 'Every recommendation pairs general nutrition advice with organic alternatives such as vermicompost, compost, farmyard manure, neem cake, biofertilizers, and Integrated Pest Management.',
  },
  {
    icon: Sprout,
    title: 'Accessible Across Rural & Mobile Browsers',
    text: 'Built as a fast, lightweight web application with plain language, responsive mobile screens, and clear visual cards so farmers can look up crop care straight from the field.',
  },
];

export function AboutPage() {
  const { navigate } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      <div className="max-w-3xl space-y-4">
        <p className="text-sm font-semibold text-[#2D7A47]">About GreenKisan</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#14452F]">
          Smart Agricultural Support Built for Sustainable Farming
        </h1>
        <p className="text-base text-[#3C4F43] leading-relaxed">
          GreenKisan helps farmers make calmer, better-informed crop health decisions—combining
          AI-powered disease and pest fertilizer advice with trustworthy crop management, organic
          soil building, and responsible pesticide safety education.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-7 space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#E7F3EB] text-[#14452F] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#14452F]">{pillar.title}</h2>
              <p className="text-sm text-[#495C50] leading-relaxed">{pillar.text}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#14452F]">
            Our AI &amp; Soil Safety Commitment
          </h2>
          <ul className="space-y-2.5 text-sm text-[#3C4F43]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#2D7A47] shrink-0 mt-0.5" />
              <span>Exact soil nutrient levels should always be verified through laboratory soil testing (Soil Health Cards).</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#2D7A47] shrink-0 mt-0.5" />
              <span>AI fertilizer and organic advice is generated live by Google Gemini on our secure backend—never hardcoded.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#2D7A47] shrink-0 mt-0.5" />
              <span>Backend architecture connects cleanly to MongoDB Atlas via server environment secrets.</span>
            </li>
          </ul>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('plant-doctor')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#14452F] hover:bg-[#1C5A3E] rounded-xl transition-colors"
            >
              Open Disease &amp; Pest Advisor
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('safety')}
              className="px-5 py-2.5 text-sm font-semibold text-[#14452F] border border-[#D4CCB8] hover:border-[#14452F] rounded-xl transition-colors"
            >
              Read Pesticide Safety
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#FAF8F3] border border-[#EAE4D6] rounded-xl p-5">
          <SoilCycleDiagram />
        </div>
      </div>
    </div>
  );
}
