import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookmarkCheck,
  Bug,
  CheckCircle2,
  Database,
  FlaskConical,
  History,
  Leaf,
  Loader2,
  Star,
  Trash2,
  Wheat,
} from 'lucide-react';
import { AnalysisResultCards } from '../components/AnalysisResultCards';
import { useApp } from '../context/AppContext';
import { api, ApiError } from '../services/api';
import type { GeneratedRecommendation, SessionAnalysisRecord } from '../types';
import { CropManagementPage } from './CropManagementPage';
import { FertilizerPage } from './FertilizerPage';
import { OrganicFarmingPage } from './OrganicFarmingPage';
import { PestManagementPage } from './PestManagementPage';
import { PlantDoctorPage } from './PlantDoctorPage';

function MongoStatusNotice({
  connected,
  message,
}: {
  connected: boolean;
  message: string;
}) {
  if (connected) return null;
  return (
    <div className="bg-[#FAF8F3] border border-[#E6DFCE] rounded-2xl p-4 flex items-start gap-3 text-xs text-[#4A3224]">
      <Database className="w-4 h-4 text-[#75503B] shrink-0 mt-0.5" />
      <div>
        <p className="font-semibold text-[#5D3E2E]">MongoDB Atlas Configuration</p>
        <p className="mt-0.5 leading-relaxed">{message}</p>
      </div>
    </div>
  );
}

export function DashboardPage() {
  const { dashboardTab, setDashboardTab } = useApp();

  const [dbConnected, setDbConnected] = useState(false);
  const [historyItems, setHistoryItems] = useState<SessionAnalysisRecord[]>([]);
  const [historyMessage, setHistoryMessage] = useState('');
  const [historyLoading, setHistoryLoading] = useState(false);
  const [expandedAnalysisId, setExpandedAnalysisId] = useState<string | null>(null);

  const [savedRecs, setSavedRecs] = useState<GeneratedRecommendation[]>([]);
  const [recsMessage, setRecsMessage] = useState('');
  const [recsLoading, setRecsLoading] = useState(false);

  // Feedback form state
  const [farmerName, setFarmerName] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [comments, setComments] = useState('');
  const [feedbackSubmitting, setFeedbackSubmitting] = useState(false);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);
  const [feedbackSuccess, setFeedbackSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (dashboardTab === 'history' || dashboardTab === 'overview') {
      setHistoryLoading(true);
      api
        .getAnalysisHistory()
        .then((res) => {
          setHistoryItems(res.data);
          setHistoryMessage(res.message);
          setDbConnected(res.databaseConnected);
        })
        .catch(() => {
          setHistoryItems([]);
        })
        .finally(() => setHistoryLoading(false));
    }

    if (dashboardTab === 'saved-recommendations' || dashboardTab === 'overview') {
      setRecsLoading(true);
      api
        .getRecommendations()
        .then((res) => {
          setSavedRecs(res.data);
          setRecsMessage(res.message);
          setDbConnected(res.databaseConnected);
        })
        .catch(() => {
          setSavedRecs([]);
        })
        .finally(() => setRecsLoading(false));
    }
  }, [dashboardTab]);

  const handleDeleteHistory = async (id: string) => {
    try {
      await api.deleteAnalysis(id);
      setHistoryItems((prev) => prev.filter((item) => item.id !== id));
      if (expandedAnalysisId === id) setExpandedAnalysisId(null);
    } catch {
      // Ignore if already removed
    }
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackError(null);
    setFeedbackSuccess(null);

    if (comments.trim().length < 5) {
      setFeedbackError('Please share at least 5 characters of feedback.');
      return;
    }

    setFeedbackSubmitting(true);
    try {
      const response = await api.submitFeedback({
        rating,
        comments: comments.trim(),
        farmerName: farmerName.trim() || undefined,
      });
      setFeedbackSuccess(response.message);
      setComments('');
      setFarmerName('');
    } catch (err) {
      setFeedbackError(
        err instanceof ApiError ? err.message : 'Unable to submit feedback right now.'
      );
    } finally {
      setFeedbackSubmitting(false);
    }
  };

  if (dashboardTab === 'plant-doctor') {
    return <PlantDoctorPage embedded />;
  }
  if (dashboardTab === 'fertilizers') {
    return <FertilizerPage embedded />;
  }
  if (dashboardTab === 'crops') {
    return <CropManagementPage embedded />;
  }
  if (dashboardTab === 'pests') {
    return <PestManagementPage embedded />;
  }
  if (dashboardTab === 'organic') {
    return <OrganicFarmingPage embedded />;
  }

  if (dashboardTab === 'history') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14452F]">
              Previous Advisory History
            </h1>
            <p className="text-sm text-[#495C50] mt-1">
              Review Disease &amp; Pest Fertilizer reports generated for your crops.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDashboardTab('plant-doctor')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#14452F] rounded-xl"
          >
            <FlaskConical className="w-4 h-4" />
            New Fertilizer Advice
          </button>
        </div>

        <MongoStatusNotice
          connected={dbConnected}
          message={
            historyMessage ||
            'Add MONGODB_URI in Settings > Secrets to permanently store ImageAnalysis records in MongoDB Atlas.'
          }
        />

        {historyLoading ? (
          <div className="py-10 text-center text-sm text-[#54675B]">Loading history...</div>
        ) : historyItems.length === 0 ? (
          <div className="bg-white border border-[#E6DFCE] rounded-2xl p-10 text-center space-y-3">
            <History className="w-8 h-8 text-[#75503B] mx-auto" />
            <h2 className="font-display text-lg font-bold text-[#14452F]">
              No Fertilizer Advisories Yet
            </h2>
            <p className="text-sm text-[#495C50] max-w-md mx-auto">
              Enter a crop disease or pest name in Disease &amp; Pest Advisor to get fertilizer and
              organic recommendations saved here automatically.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setDashboardTab('plant-doctor')}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#14452F] rounded-xl"
              >
                Open Disease &amp; Pest Advisor
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {historyItems.map((record) => {
              const isOpen = expandedAnalysisId === record.id;
              const issueSummary = [
                record.diseaseName && record.diseaseName !== 'None specified'
                  ? `Disease: ${record.diseaseName}`
                  : '',
                record.pestName && record.pestName !== 'None specified'
                  ? `Pest: ${record.pestName}`
                  : '',
              ]
                .filter(Boolean)
                .join(' · ');

              return (
                <div
                  key={record.id}
                  className="bg-white border border-[#E6DFCE] rounded-2xl p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#14452F]">
                        {record.cropName} — {issueSummary || 'Crop Advisory'}
                      </h2>
                      <p className="text-xs text-[#54675B] mt-0.5 font-mono tabular-nums">
                        {new Date(record.analysisDate).toLocaleString()}
                        {record.growthStage ? ` · Stage: ${record.growthStage}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setExpandedAnalysisId(isOpen ? null : record.id)}
                        className="px-3.5 py-2 text-xs font-semibold text-[#14452F] bg-[#FAF8F3] border border-[#D4CCB8] rounded-lg"
                      >
                        {isOpen ? 'Hide Full Report' : 'View Full Report'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteHistory(record.id)}
                        aria-label="Delete session analysis"
                        className="p-2 text-[#991B1B] hover:bg-[#FEF2F2] rounded-lg border border-[#FECACA]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  {isOpen && (
                    <div className="pt-4 border-t border-[#EFEAE0]">
                      <AnalysisResultCards
                        result={record.result}
                        analysisDate={record.analysisDate}
                        embeddedInDashboard
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (dashboardTab === 'saved-recommendations') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14452F]">
              Saved Recommendations
            </h1>
            <p className="text-sm text-[#495C50] mt-1">
              Fertilizer and organic nutrition plans generated in your active session.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDashboardTab('fertilizers')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#14452F] rounded-xl"
          >
            <FlaskConical className="w-4 h-4" />
            New Fertilizer Plan
          </button>
        </div>

        <MongoStatusNotice
          connected={dbConnected}
          message={
            recsMessage ||
            'Add MONGODB_URI in Settings > Secrets to permanently store Recommendation records in MongoDB Atlas.'
          }
        />

        {recsLoading ? (
          <div className="py-10 text-center text-sm text-[#54675B]">Loading recommendations...</div>
        ) : savedRecs.length === 0 ? (
          <div className="bg-white border border-[#E6DFCE] rounded-2xl p-10 text-center space-y-3">
            <BookmarkCheck className="w-8 h-8 text-[#2D7A47] mx-auto" />
            <h2 className="font-display text-lg font-bold text-[#14452F]">
              No Session Recommendations Yet
            </h2>
            <p className="text-sm text-[#495C50] max-w-md mx-auto">
              Generate a tailored nutrition guide in Fertilizer Advisor to view it here during your
              session.
            </p>
            <button
              type="button"
              onClick={() => setDashboardTab('fertilizers')}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#14452F] rounded-xl"
            >
              Open Fertilizer Advisor
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {savedRecs.map((rec) => (
              <article
                key={rec.id}
                className="bg-white border border-[#E6DFCE] rounded-2xl p-6 space-y-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-[#14452F]">
                    {rec.cropName} · {rec.growthStage}
                  </h2>
                  <span className="text-xs font-mono tabular-nums text-[#6B776F]">
                    {new Date(rec.date).toLocaleString()}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#6D4C3D]">Focus: {rec.problem}</p>
                <p className="text-sm text-[#3C4F43] leading-relaxed">
                  {rec.recommendationSummary}
                </p>
                <p className="text-xs text-[#2D7A47] font-medium">
                  Suggested categories:{' '}
                  {rec.recommendedFertilizers.map((f) => f.name).join(' · ')}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (dashboardTab === 'feedback') {
    return (
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14452F]">
            Farmer Feedback
          </h1>
          <p className="text-sm text-[#495C50] mt-1">
            Share how GreenKisan can better support your crops, soil care, and local farming
            needs.
          </p>
        </div>

        <form
          onSubmit={handleFeedbackSubmit}
          className="bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-8 space-y-5"
        >
          <div>
            <label
              htmlFor="feedback-name"
              className="block text-sm font-medium text-[#14452F] mb-1.5"
            >
              Your Name (optional)
            </label>
            <input
              id="feedback-name"
              type="text"
              value={farmerName}
              onChange={(e) => setFarmerName(e.target.value)}
              placeholder="e.g., Ramesh Kumar"
              className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl focus:outline-none focus:border-[#2D7A47] focus:bg-white"
            />
          </div>

          <div>
            <span className="block text-sm font-medium text-[#14452F] mb-2">
              How helpful is GreenKisan for your farm? ({rating} / 5)
            </span>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setRating(num)}
                  aria-label={`Rate ${num} out of 5`}
                  className={`p-2 rounded-lg border transition-colors ${
                    num <= rating
                      ? 'bg-[#E7F3EB] border-[#2D7A47] text-[#14452F]'
                      : 'bg-[#FAF8F3] border-[#E6DFCE] text-[#9CA3AF]'
                  }`}
                >
                  <Star className={`w-5 h-5 ${num <= rating ? 'fill-[#2D7A47]' : ''}`} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="feedback-comments"
              className="block text-sm font-medium text-[#14452F] mb-1.5"
            >
              Your Comments &amp; Suggestions
            </label>
            <textarea
              id="feedback-comments"
              rows={4}
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Tell us what worked well or which regional crop or organic guide you would like added..."
              required
              className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl focus:outline-none focus:border-[#2D7A47] focus:bg-white resize-y"
            />
          </div>

          {feedbackError && (
            <div
              role="alert"
              className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3.5 flex items-start gap-2.5 text-sm text-[#991B1B]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{feedbackError}</span>
            </div>
          )}

          {feedbackSuccess && (
            <div
              role="status"
              className="bg-[#E7F3EB] border border-[#BBDAC5] rounded-xl p-4 flex items-start gap-2.5 text-sm text-[#14452F]"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#2D7A47]" />
              <span>{feedbackSuccess}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={feedbackSubmitting}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#14452F] hover:bg-[#1C5A3E] disabled:opacity-60 rounded-xl transition-colors"
          >
            {feedbackSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            Submit Feedback
          </button>
        </form>
      </div>
    );
  }

  // Default: Overview Tab
  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#2D7A47]">
            GreenKisan Farmer Workspace · Open Access
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14452F]">
            Welcome to GreenKisan Farmer Dashboard
          </h1>
          <p className="text-sm text-[#495C50] max-w-2xl">
            Enter any crop disease or pest name to get fertilizer recommendations, step-by-step
            application instructions, and organic alternatives—no sign-up or login required.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setDashboardTab('plant-doctor')}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#14452F] hover:bg-[#1C5A3E] rounded-xl transition-colors whitespace-nowrap shrink-0"
        >
          <FlaskConical className="w-4 h-4" />
          Get Fertilizer Advice
        </button>
      </div>

      {/* Session Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-[#E6DFCE] rounded-2xl p-5">
          <p className="text-xs text-[#6B776F]">Disease &amp; Pest Advisories</p>
          <p className="font-mono tabular-nums text-2xl font-semibold text-[#14452F] mt-1">
            {historyItems.length}
          </p>
          <p className="text-xs text-[#54675B] mt-1">
            {dbConnected ? 'Saved in MongoDB Atlas' : 'Active session (add MONGODB_URI)'}
          </p>
        </div>
        <div className="bg-white border border-[#E6DFCE] rounded-2xl p-5">
          <p className="text-xs text-[#6B776F]">Saved Nutrition Plans</p>
          <p className="font-mono tabular-nums text-2xl font-semibold text-[#14452F] mt-1">
            {savedRecs.length}
          </p>
          <p className="text-xs text-[#54675B] mt-1">Linked with Fertilizer Catalog</p>
        </div>
        <div className="bg-white border border-[#E6DFCE] rounded-2xl p-5">
          <p className="text-xs text-[#6B776F]">Agricultural Knowledge Base</p>
          <p className="font-mono tabular-nums text-2xl font-semibold text-[#14452F] mt-1">
            10 Crops · 9 Inputs
          </p>
          <p className="text-xs text-[#54675B] mt-1">Open access for all farmers</p>
        </div>
      </div>

      {/* Quick Module Launch Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[
          {
            tab: 'plant-doctor' as const,
            icon: FlaskConical,
            title: 'Disease & Pest Advisor',
            desc: 'Enter disease and pest names to get fertilizer choices, usage steps, and organic options.',
          },
          {
            tab: 'fertilizers' as const,
            icon: FlaskConical,
            title: 'Fertilizer Recommendations',
            desc: 'Match crop stage and symptoms to organic and mineral nutrition guides.',
          },
          {
            tab: 'crops' as const,
            icon: Wheat,
            title: 'Crop Management',
            desc: 'Soil, climate, irrigation, and harvest guides for 10 major crops.',
          },
          {
            tab: 'pests' as const,
            icon: Bug,
            title: 'Pest Management',
            desc: 'Search pests and diseases with biological control and IPM steps.',
          },
          {
            tab: 'organic' as const,
            icon: Leaf,
            title: 'Organic Farming',
            desc: 'Vermicomposting, biofertilizers, neem sprays, and crop rotation.',
          },
          {
            tab: 'history' as const,
            icon: History,
            title: 'Previous Analysis History',
            desc: 'Review plant reports generated during your current session.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.tab}
              type="button"
              onClick={() => setDashboardTab(card.tab)}
              className="group text-left bg-white hover:border-[#2D7A47] border border-[#E6DFCE] rounded-2xl p-5 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#E7F3EB] text-[#14452F] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-display text-base font-bold text-[#14452F] mt-4">
                  {card.title}
                </h2>
                <p className="text-sm text-[#495C50] mt-1 leading-relaxed">{card.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2D7A47] group-hover:text-[#14452F]">
                Open Tool
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
