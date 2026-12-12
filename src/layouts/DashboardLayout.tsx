import React, { useState } from 'react';
import {
  BookmarkCheck,
  Bug,
  FlaskConical,
  History,
  Home,
  LayoutDashboard,
  Leaf,
  Menu,
  MessageSquare,
  Wheat,
  X,
} from 'lucide-react';
import { GreenKisanMark } from '../components/BotanicalVisuals';
import { useApp } from '../context/AppContext';
import type { DashboardTab } from '../types';

const SIDEBAR_ITEMS: {
  id: DashboardTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
  { id: 'plant-doctor', label: 'Disease & Pest Advisor', icon: FlaskConical },
  { id: 'fertilizers', label: 'Fertilizer Catalog', icon: Leaf },
  { id: 'crops', label: 'Crop Management', icon: Wheat },
  { id: 'pests', label: 'Pest Management', icon: Bug },
  { id: 'organic', label: 'Organic Farming', icon: Leaf },
  { id: 'history', label: 'Analysis History', icon: History },
  { id: 'saved-recommendations', label: 'Saved Recommendations', icon: BookmarkCheck },
  { id: 'feedback', label: 'Feedback', icon: MessageSquare },
];

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { dashboardTab, setDashboardTab, navigate } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeItem =
    SIDEBAR_ITEMS.find((item) => item.id === dashboardTab) || SIDEBAR_ITEMS[0];

  const handleSelectTab = (tab: DashboardTab) => {
    setDashboardTab(tab);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#17261E] flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[264px] shrink-0 bg-[#14452F] text-[#E9F1EC] flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col min-h-0">
          <div className="h-16 px-5 border-b border-white/15 flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-2.5 text-left"
            >
              <GreenKisanMark className="w-7 h-7" />
              <span className="font-display text-lg font-bold text-white">GreenKisan</span>
            </button>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className="lg:hidden p-1.5 rounded-lg text-[#CBE0D3] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav aria-label="Farmer Dashboard Navigation" className="p-3 space-y-1 overflow-y-auto">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = dashboardTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors text-left ${
                    isActive
                      ? 'bg-[#2D7A47] text-white font-semibold'
                      : 'text-[#CBE0D3] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/15 space-y-2">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium text-[#CBE0D3] hover:bg-white/10 hover:text-white transition-colors"
          >
            <Home className="w-4 h-4" />
            Public Website
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Contextual Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur border-b border-[#E6DFCE] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open dashboard navigation"
              className="lg:hidden p-2 rounded-lg border border-[#E6DFCE] text-[#14452F]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm truncate">
              <span className="text-[#6B776F] hidden sm:inline">Farmer Dashboard</span>
              <span className="text-[#C7BBA6] hidden sm:inline">/</span>
              <span className="font-display font-bold text-[#14452F] truncate">
                {activeItem.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectTab('plant-doctor')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#14452F] hover:bg-[#1C5A3E] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <FlaskConical className="w-4 h-4" />
              Get Fertilizer Advice
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
