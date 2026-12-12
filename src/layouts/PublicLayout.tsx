import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GreenKisanMark } from '../components/BotanicalVisuals';
import { useApp } from '../context/AppContext';
import type { PageId } from '../types';

const PRIMARY_NAV: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'plant-doctor', label: 'Disease & Pest AI' },
  { id: 'crops', label: 'Crops' },
  { id: 'fertilizers', label: 'Fertilizers' },
  { id: 'pests', label: 'Pests' },
  { id: 'organic', label: 'Organic' },
  { id: 'safety', label: 'Safety' },
  { id: 'about', label: 'About' },
];

const MOBILE_NAV: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'crops', label: 'Crop Management' },
  { id: 'plant-doctor', label: 'Disease & Pest Fertilizer Advisor' },
  { id: 'fertilizers', label: 'Fertilizer Recommendations' },
  { id: 'pests', label: 'Pest Management' },
  { id: 'organic', label: 'Organic Farming' },
  { id: 'safety', label: 'Pesticide Safety' },
];

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const { currentPage, navigate } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    navigate(page);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#17261E]">
      {/* Sticky Single-Row Header */}
      <header className="sticky top-0 z-40 bg-[#FAF8F3]/95 backdrop-blur border-b border-[#E6DFCE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D7A47] rounded-md"
          >
            <GreenKisanMark className="w-7 h-7 shrink-0" />
            <span className="font-display text-lg font-bold tracking-tight text-[#14452F]">
              GreenKisan
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 text-sm font-medium"
          >
            {PRIMARY_NAV.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                    active
                      ? 'text-[#14452F] border-[#2D7A47] font-semibold'
                      : 'text-[#44564B] border-transparent hover:text-[#14452F] hover:border-[#C5D8CB]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Direct Dashboard Action */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('dashboard')}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#14452F] hover:bg-[#1C5A3E] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Farmer Dashboard
            </button>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E6DFCE] bg-white text-[#14452F]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E6DFCE] bg-white px-4 py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {MOBILE_NAV.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#E7F3EB] text-[#14452F] font-semibold'
                        : 'text-[#314439] hover:bg-[#FAF8F3]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-[#EFEAE0] flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleNavClick('dashboard')}
                className="flex-1 min-w-[140px] px-4 py-2.5 text-sm font-semibold text-white bg-[#14452F] hover:bg-[#1C5A3E] rounded-lg transition-colors"
              >
                Open Farmer Dashboard
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Quiet Structured Footer */}
      <footer className="bg-[#14452F] text-[#E9F1EC] mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-white/15">
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-2.5">
                <GreenKisanMark className="w-7 h-7" />
                <span className="font-display text-lg font-bold text-white">GreenKisan</span>
              </div>
              <p className="text-sm text-[#CBE0D3] font-medium">
                Smart Farming for a Greener Tomorrow.
              </p>
              <p className="text-sm text-[#B4CEBE] max-w-md leading-relaxed">
                Practical agricultural advisory supporting visual crop health checks, responsible
                fertilizer selection, Integrated Pest Management, and sustainable organic soil
                stewardship.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Advisory Tools</h3>
              <ul className="space-y-2 text-sm text-[#CBE0D3]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('plant-doctor')}
                    className="hover:text-white transition-colors"
                  >
                    Disease &amp; Pest Advisor
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('fertilizers')}
                    className="hover:text-white transition-colors"
                  >
                    Fertilizer Recommendations
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('crops')}
                    className="hover:text-white transition-colors"
                  >
                    Crop Management
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('pests')}
                    className="hover:text-white transition-colors"
                  >
                    Pest Management
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Stewardship &amp; Workspace</h3>
              <ul className="space-y-2 text-sm text-[#CBE0D3]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('organic')}
                    className="hover:text-white transition-colors"
                  >
                    Organic Farming
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('safety')}
                    className="hover:text-white transition-colors"
                  >
                    Pesticide Safety
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('about')}
                    className="hover:text-white transition-colors"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('dashboard')}
                    className="hover:text-white transition-colors"
                  >
                    Farmer Dashboard
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B4CEBE]">
            <p>© {new Date().getFullYear()} GreenKisan. Smart Agricultural Support &amp; Organic Farming Advisory.</p>
            <p>
              Preliminary advisory only — confirm treatments with product labels and local
              agricultural extension services.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
