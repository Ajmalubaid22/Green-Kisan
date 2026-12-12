import React, { useEffect, useState } from 'react';
import {
  Bug,
  CloudSun,
  Droplets,
  FlaskConical,
  Mountain,
  Search,
  Scissors,
  ShieldAlert,
  Sprout,
} from 'lucide-react';
import { api } from '../services/api';
import type { CropRecord } from '../types';

const SEASONS = ['all', 'Kharif', 'Rabi', 'Year-round'];
const CATEGORIES = ['all', 'Cereal', 'Vegetable', 'Cash Crop', 'Millet', 'Oilseed', 'Spice'];

export function CropManagementPage({ embedded = false }: { embedded?: boolean }) {
  const [crops, setCrops] = useState<CropRecord[]>([]);
  const [selectedCropId, setSelectedCropId] = useState<string>('rice');
  const [search, setSearch] = useState('');
  const [season, setSeason] = useState('all');
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .getCrops({ search, season, category })
      .then((res) => {
        if (!active) return;
        setCrops(res.data);
        if (res.data.length > 0 && !res.data.some((c) => c.id === selectedCropId)) {
          setSelectedCropId(res.data[0].id);
        }
      })
      .catch(() => {
        if (active) setCrops([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [search, season, category]);

  const activeCrop = crops.find((c) => c.id === selectedCropId) || crops[0] || null;

  const containerClass = embedded
    ? 'space-y-6'
    : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8';

  return (
    <div className={containerClass}>
      <div className="max-w-3xl space-y-2.5">
        <p className="text-sm font-semibold text-[#2D7A47]">Crop Management Library</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#14452F]">
          Practical Field Guides for 10 Essential Crops
        </h1>
        <p className="text-base text-[#495C50] leading-relaxed">
          Search and filter soil, climate, irrigation, balanced nutrition, pest, disease,
          maintenance, and harvesting guidance across major food and cash crops.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white border border-[#E6DFCE] rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#6B776F] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by crop, pest, disease, or soil type..."
            aria-label="Search crops"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl focus:outline-none focus:border-[#2D7A47] focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-[#EFEAE0] rounded-xl overflow-x-auto">
            {SEASONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSeason(item)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                  season === item
                    ? 'bg-white text-[#14452F]'
                    : 'text-[#495C50] hover:text-[#14452F]'
                }`}
              >
                {item === 'all' ? 'All Seasons' : item}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter by crop category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3.5 py-2 text-xs font-semibold bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl text-[#14452F] focus:outline-none focus:border-[#2D7A47]"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Master-Detail Crop Explorer */}
      {loading ? (
        <div className="py-12 text-center text-sm text-[#54675B]">Loading crop guides...</div>
      ) : crops.length === 0 ? (
        <div className="bg-white border border-[#E6DFCE] rounded-2xl p-10 text-center space-y-2">
          <p className="font-display text-lg font-bold text-[#14452F]">No matching crops found</p>
          <p className="text-sm text-[#54675B]">
            Try clearing your search term or selecting All Seasons and All Categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setSeason('all');
              setCategory('all');
            }}
            className="mt-2 px-4 py-2 text-sm font-semibold text-white bg-[#14452F] rounded-xl"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Crop List Column */}
          <div className="lg:col-span-4 space-y-2.5">
            {crops.map((crop) => {
              const isActive = activeCrop?.id === crop.id;
              return (
                <button
                  key={crop.id}
                  type="button"
                  onClick={() => setSelectedCropId(crop.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors ${
                    isActive
                      ? 'bg-[#14452F] text-white border-[#14452F]'
                      : 'bg-white text-[#14452F] border-[#E6DFCE] hover:border-[#2D7A47]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-base">{crop.cropName}</span>
                    <span
                      className={`text-xs ${isActive ? 'text-[#CBE0D3]' : 'text-[#6D4C3D]'}`}
                    >
                      {crop.season}
                    </span>
                  </div>
                  <p
                    className={`text-xs mt-1 ${
                      isActive ? 'text-[#B4CEBE]' : 'text-[#54675B]'
                    }`}
                  >
                    {crop.category} · <span className="italic">{crop.scientificName}</span>
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Crop Full Guide */}
          {activeCrop && (
            <article className="lg:col-span-8 bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="border-b border-[#EFEAE0] pb-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14452F]">
                    {activeCrop.cropName}
                  </h2>
                  <span className="text-xs text-[#6D4C3D] font-medium">
                    {activeCrop.category} · {activeCrop.season} Season
                  </span>
                </div>
                <p className="text-sm italic text-[#54675B] mt-0.5">
                  {activeCrop.scientificName}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="space-y-1.5">
                  <h3 className="font-semibold text-[#14452F] flex items-center gap-2">
                    <Mountain className="w-4 h-4 text-[#75503B]" />
                    Soil Requirements
                  </h3>
                  <p className="text-[#3C4F43] leading-relaxed">{activeCrop.soilRequirements}</p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-semibold text-[#14452F] flex items-center gap-2">
                    <CloudSun className="w-4 h-4 text-[#75503B]" />
                    Climate Requirements
                  </h3>
                  <p className="text-[#3C4F43] leading-relaxed">
                    {activeCrop.climateRequirements}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-semibold text-[#14452F] flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-[#2D7A47]" />
                    Water Requirements
                  </h3>
                  <p className="text-[#3C4F43] leading-relaxed">{activeCrop.waterRequirements}</p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-semibold text-[#14452F] flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-[#2D7A47]" />
                    Fertilizer Information
                  </h3>
                  <p className="text-[#3C4F43] leading-relaxed">
                    {activeCrop.fertilizerInformation}
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-[#EFEAE0]">
                  <h3 className="font-semibold text-[#14452F] flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-[#75503B]" />
                    Common Diseases
                  </h3>
                  <ul className="space-y-1 text-[#3C4F43]">
                    {activeCrop.commonDiseases.map((disease) => (
                      <li key={disease}>• {disease}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pt-4 border-t border-[#EFEAE0]">
                  <h3 className="font-semibold text-[#14452F] flex items-center gap-2">
                    <Bug className="w-4 h-4 text-[#75503B]" />
                    Common Pests
                  </h3>
                  <ul className="space-y-1 text-[#3C4F43]">
                    {activeCrop.commonPests.map((pest) => (
                      <li key={pest}>• {pest}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5 pt-4 border-t border-[#EFEAE0]">
                  <h3 className="font-semibold text-[#14452F] flex items-center gap-2">
                    <Sprout className="w-4 h-4 text-[#2D7A47]" />
                    Crop Maintenance
                  </h3>
                  <p className="text-[#3C4F43] leading-relaxed">{activeCrop.cropMaintenance}</p>
                </div>

                <div className="space-y-1.5 pt-4 border-t border-[#EFEAE0]">
                  <h3 className="font-semibold text-[#14452F] flex items-center gap-2">
                    <Scissors className="w-4 h-4 text-[#2D7A47]" />
                    Harvesting Information
                  </h3>
                  <p className="text-[#3C4F43] leading-relaxed">
                    {activeCrop.harvestingInformation}
                  </p>
                </div>
              </div>
            </article>
          )}
        </div>
      )}
    </div>
  );
}
