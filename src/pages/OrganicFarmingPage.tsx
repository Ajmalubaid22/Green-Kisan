import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Leaf } from 'lucide-react';
import { SoilCycleDiagram } from '../components/BotanicalVisuals';
import { api } from '../services/api';
import type { OrganicMethod } from '../types';

const CATEGORIES = ['all', 'Soil Fertility', 'Natural Pest Control', 'Ecological Practice'];

export function OrganicFarmingPage({ embedded = false }: { embedded?: boolean }) {
  const [methods, setMethods] = useState<OrganicMethod[]>([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .getOrganicMethods()
      .then((res) => {
        if (active) setMethods(res.data);
      })
      .catch(() => {
        if (active) setMethods([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const visibleMethods = methods.filter(
    (m) => category === 'all' || m.category === category
  );

  const containerClass = embedded
    ? 'space-y-6'
    : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-10';

  return (
    <div className={containerClass}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-3">
          <p className="text-sm font-semibold text-[#2D7A47]">Organic &amp; Sustainable Farming</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#14452F]">
            Build Living Soil &amp; Natural Crop Resilience
          </h1>
          <p className="text-base text-[#495C50] leading-relaxed">
            Explore 10 core organic farming practices—from vermicomposting and biofertilizers to
            neem pest control and crop rotation—complete with preparation steps, field usage, and
            practical precautions.
          </p>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E6DFCE] rounded-2xl p-5">
          <SoilCycleDiagram />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EFEAE0] rounded-xl w-fit">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              category === cat
                ? 'bg-white text-[#14452F]'
                : 'text-[#495C50] hover:text-[#14452F]'
            }`}
          >
            {cat === 'all' ? 'All 10 Methods' : cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm text-[#54675B]">
          Loading organic farming guides...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleMethods.map((method, index) => (
            <article
              key={method.id}
              className="bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-7 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3 border-b border-[#EFEAE0] pb-3">
                  <div>
                    <span className="text-xs font-mono text-[#6D4C3D]">
                      {String(index + 1).padStart(2, '0')} · {method.category}
                    </span>
                    <h2 className="font-display text-xl font-bold text-[#14452F] mt-1">
                      {method.title}
                    </h2>
                  </div>
                  <Leaf className="w-5 h-5 text-[#2D7A47] shrink-0 mt-1" />
                </div>

                <p className="text-sm text-[#3C4F43] leading-relaxed">{method.description}</p>

                <div>
                  <h3 className="text-xs font-semibold text-[#14452F] mb-1.5">
                    Preparation Steps
                  </h3>
                  <ol className="space-y-1.5 text-sm text-[#3C4F43] list-decimal list-inside">
                    {method.preparation.map((step, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-[#14452F] mb-1.5">Key Benefits</h3>
                  <ul className="space-y-1.5 text-sm text-[#3C4F43]">
                    {method.benefits.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#2D7A47] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-[#14452F] mb-1">Field Usage</h3>
                  <p className="text-sm text-[#495C50] leading-relaxed">{method.usage}</p>
                </div>
              </div>

              <div className="bg-[#FAF8F3] border border-[#EAE4D6] rounded-xl p-3.5 text-xs text-[#5D3E2E] space-y-1">
                <p className="font-semibold flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Precautions
                </p>
                {method.precautions.map((p, idx) => (
                  <p key={idx}>• {p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
