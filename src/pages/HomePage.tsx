import React, { useState } from 'react';
import {
  ArrowRight,
  Bug,
  CheckCircle2,
  FlaskConical,
  Leaf,
  Mail,
  Send,
  ShieldAlert,
  Sprout,
  Wheat,
} from 'lucide-react';
import {
  BotanicalInspectionSchematic,
  SoilCycleDiagram,
} from '../components/BotanicalVisuals';
import { useApp } from '../context/AppContext';
import { api, ApiError } from '../services/api';
import type { PageId } from '../types';

interface FeatureCardItem {
  id: PageId;
  index: string;
  title: string;
  description: string;
  actionLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  wide?: boolean;
}

const FEATURE_CARDS: FeatureCardItem[] = [
  {
    id: 'plant-doctor',
    index: '01',
    title: 'Disease & Pest Fertilizer Advisor',
    description:
      'Enter any crop disease name or pest name to see which fertilizers to use, step-by-step application instructions, and recommended organic fertilizers.',
    actionLabel: 'Open Fertilizer Advisor',
    icon: FlaskConical,
    wide: true,
  },
  {
    id: 'fertilizers',
    index: '02',
    title: 'Fertilizer Recommendations',
    description:
      'Match crops, growth stages, and visible symptoms to suitable synthetic and organic soil inputs—always prioritizing soil testing over guesswork.',
    actionLabel: 'Explore Fertilizer Guide',
    icon: FlaskConical,
  },
  {
    id: 'crops',
    index: '03',
    title: 'Crop Management',
    description:
      'Complete field guides for 10 major crops including Rice, Wheat, Tomato, Potato, Maize, Cotton, Sugarcane, Ragi, Groundnut, and Chilli.',
    actionLabel: 'Browse 10 Crop Guides',
    icon: Wheat,
  },
  {
    id: 'pests',
    index: '04',
    title: 'Pest Control',
    description:
      'Identify insects and foliar diseases by crop and symptom, with biological controls and Integrated Pest Management steps.',
    actionLabel: 'Check Pest Library',
    icon: Bug,
  },
  {
    id: 'organic',
    index: '05',
    title: 'Organic Farming',
    description:
      'Step-by-step preparation and usage guides for vermicomposting, farmyard manure, biofertilizers, neem pest control, and crop rotation.',
    actionLabel: 'Read Organic Guides',
    icon: Leaf,
  },
  {
    id: 'safety',
    index: '06',
    title: 'Pesticide Safety',
    description:
      'Essential protection covering protective equipment, label reading, safe storage, container disposal, pollinator protection, and pre-harvest intervals.',
    actionLabel: 'Review Safety Rules',
    icon: ShieldAlert,
    wide: true,
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Enter Disease & Pest Name',
    detail:
      'Type the disease name, pest name, or both—along with your crop and growth stage—in plain everyday terms.',
  },
  {
    step: '02',
    title: 'See Which Fertilizer to Use',
    detail:
      'GreenKisan matches your crop issue to balanced fertilizers that support recovery without worsening pest outbreaks.',
  },
  {
    step: '03',
    title: 'Follow Step-by-Step Usage & Organic Options',
    detail:
      'Get clear application steps plus recommended organic fertilizers such as vermicompost, neem cake, compost, and biofertilizers.',
  },
  {
    step: '04',
    title: 'Verify & Apply Safely',
    detail:
      'Confirm exact quantities with your Soil Health Card, verified product labels, and local agricultural extension advice.',
  },
];

const FARMER_BENEFITS = [
  {
    title: 'Faster Early Field Triage',
    body: 'Spot potential blights, rusts, sucking pests, and nutrient stress early in the season before damage spreads across the plot.',
  },
  {
    title: 'Reduced Unnecessary Chemical Sprays',
    body: 'Avoid misapplying insecticides to fungal or nutrient issues by following Integrated Pest Management and biological options first.',
  },
  {
    title: 'Practical Organic Transition Support',
    body: 'Clear recipes and precautions for vermicompost, neem-based sprays, biofertilizers, and crop rotation that rebuild soil carbon.',
  },
  {
    title: 'Built for Simple Mobile & Desktop Use',
    body: 'Large readable typography, straightforward language, and guided photo upload designed for everyday farm conditions.',
  },
];

export function HomePage() {
  const { navigate } = useApp();

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSuccess, setContactSuccess] = useState<string | null>(null);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactError(null);
    setContactSuccess(null);

    if (contactName.trim().length < 2) {
      setContactError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setContactError('Please enter a valid email address.');
      return;
    }
    if (contactMessage.trim().length < 10) {
      setContactError('Please enter a message of at least 10 characters.');
      return;
    }

    setContactSubmitting(true);
    try {
      const response = await api.submitContact({
        name: contactName.trim(),
        email: contactEmail.trim(),
        message: contactMessage.trim(),
      });
      setContactSuccess(response.message);
      setContactName('');
      setContactEmail('');
      setContactMessage('');
    } catch (err) {
      setContactError(
        err instanceof ApiError ? err.message : 'Unable to send message right now.'
      );
    } finally {
      setContactSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#E6DFCE] bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#2D7A47] tracking-normal mb-3">
                GreenKisan · Smart Farming for a Greener Tomorrow.
              </p>
              <h1
                className="font-display font-bold tracking-tight text-[#14452F] leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)' }}
              >
                Grow Better. Farm Smarter. Live Greener.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#3C4F43] leading-relaxed max-w-2xl">
                Your smart agricultural assistant for crop health, fertilizer recommendations,
                pest management, and sustainable farming.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('plant-doctor')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#14452F] hover:bg-[#1C5A3E] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <FlaskConical className="w-4 h-4" />
                  Get Fertilizer Advice
                </button>
                <a
                  href="#farming-solutions"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#14452F] bg-white border border-[#D4CCB8] hover:border-[#14452F] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Farming Solutions
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="mt-10 pt-6 border-t border-[#E6DFCE] grid grid-cols-3 gap-6 max-w-xl">
                <div>
                  <p className="font-mono tabular-nums text-xl font-semibold text-[#14452F]">10</p>
                  <p className="text-xs text-[#54675B] mt-0.5">Detailed Crop Guides</p>
                </div>
                <div>
                  <p className="font-mono tabular-nums text-xl font-semibold text-[#14452F]">9</p>
                  <p className="text-xs text-[#54675B] mt-0.5">Fertilizer &amp; Organic Inputs</p>
                </div>
                <div>
                  <p className="font-mono tabular-nums text-xl font-semibold text-[#14452F]">100%</p>
                  <p className="text-xs text-[#54675B] mt-0.5">Safety-First Guidance</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <BotanicalInspectionSchematic />
            </div>
          </div>
        </div>
      </section>

      {/* Core Farming Solutions Bento Grid */}
      <section id="farming-solutions" className="py-16 lg:py-20 bg-white border-b border-[#E6DFCE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2D7A47]">Core Advisory Platform</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#14452F] mt-2">
              Six Practical Tools for Healthier Crops and Living Soil
            </h2>
            <p className="text-base text-[#495C50] mt-3 leading-relaxed">
              Every module connects visual plant diagnostics with organic soil care, Integrated
              Pest Management, and safe input handling.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => navigate(card.id)}
                  className={`group text-left bg-[#FAF8F3] hover:bg-white border border-[#E6DFCE] hover:border-[#2D7A47] rounded-2xl p-6 flex flex-col justify-between transition-colors ${
                    card.wide ? 'lg:col-span-2' : 'lg:col-span-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#E7F3EB] text-[#14452F] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono tabular-nums text-xs text-[#6D4C3D]">
                        {card.index}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#14452F] mt-5">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#495C50] mt-2 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EAE4D6] flex items-center justify-between text-sm font-semibold text-[#2D7A47] group-hover:text-[#14452F]">
                    <span>{card.actionLabel}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* About GreenKisan & How It Works */}
      <section className="py-16 lg:py-20 bg-[#FAF8F3] border-b border-[#E6DFCE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* About GreenKisan */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-sm font-semibold text-[#6D4C3D]">About GreenKisan</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#14452F]">
                Encouraging Responsible Farming Without Guesswork
              </h2>
              <p className="text-base text-[#3C4F43] leading-relaxed">
                Unverified chemical spraying and unbalanced fertilizer use raise costs, degrade
                soil biology, and put farmer health at risk. GreenKisan combines Gemini AI visual
                symptom inspection with practical organic farming knowledge so growers can act early
                and thoughtfully.
              </p>
              <p className="text-base text-[#3C4F43] leading-relaxed">
                We treat every photo analysis as preliminary guidance—never inventing dosages or
                replacing laboratory soil tests—and guide farmers toward verified labels and local
                agricultural extension services.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#14452F] hover:text-[#2D7A47]"
                >
                  Read our mission and safety principles
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <Sprout className="w-5 h-5 text-[#2D7A47]" />
                <h3 className="font-display text-lg font-bold text-[#14452F]">
                  Living Soil &amp; IPM Foundation
                </h3>
              </div>
              <SoilCycleDiagram />
              <p className="text-xs text-[#54675B] leading-relaxed">
                Healthy organic topsoil supports deeper root systems, reduces water stress, and
                makes crops naturally more resilient against common leaf blights and sap-sucking
                pests.
              </p>
            </div>
          </div>

          {/* How It Works */}
          <div className="pt-12 border-t border-[#E6DFCE]">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#2D7A47]">How It Works</p>
              <h2 className="font-display text-3xl font-bold text-[#14452F] mt-2">
                From Field Photo to Actionable Organic &amp; Crop Guidance
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {HOW_IT_WORKS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white border border-[#E6DFCE] rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono tabular-nums text-sm font-medium text-[#6D4C3D]">
                      {item.step}.
                    </span>
                    <h3 className="font-display text-base font-bold text-[#14452F] mt-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#495C50] mt-2 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits for Farmers */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E6DFCE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-sm font-semibold text-[#2D7A47]">Benefits for Farmers</p>
              <h2 className="font-display text-3xl font-bold text-[#14452F]">
                Designed Around Real Field Decisions
              </h2>
              <p className="text-sm text-[#495C50] leading-relaxed">
                Whether managing staple grains or high-value vegetables, GreenKisan keeps essential
                agronomic guidance clear, safe, and one tap away.
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => navigate('dashboard')}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#14452F] hover:bg-[#1C5A3E] rounded-xl transition-colors whitespace-nowrap"
                >
                  Open Farmer Dashboard
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {FARMER_BENEFITS.map((benefit) => (
                <div
                  key={benefit.title}
                  className="bg-[#FAF8F3] border border-[#E6DFCE] rounded-2xl p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#2D7A47] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-base font-bold text-[#14452F]">
                        {benefit.title}
                      </h3>
                      <p className="text-sm text-[#495C50] mt-1.5 leading-relaxed">
                        {benefit.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 lg:py-20 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-semibold text-[#6D4C3D]">Contact GreenKisan</p>
              <h2 className="font-display text-3xl font-bold text-[#14452F]">
                Questions, Regional Crop Requests, or Farmer Support
              </h2>
              <p className="text-sm text-[#495C50] leading-relaxed">
                Reach out to suggest additional regional crops, local language support, or
                sustainable farming guides. For urgent crop outbreaks, always also consult your
                nearest Krishi Vigyan Kendra or local agricultural extension office.
              </p>
              <div className="pt-2 space-y-2 text-sm text-[#314439]">
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#2D7A47]" />
                  <span>advisory@greenkisan.org</span>
                </div>
                <p className="text-xs text-[#6B776F]">
                  Platform guidance aligns with Integrated Pest Management and Soil Health Card
                  principles.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#E6DFCE] rounded-2xl p-6 sm:p-8">
              <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#14452F] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Ramesh Kumar"
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl text-[#17261E] focus:outline-none focus:border-[#2D7A47] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#14452F] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="farmer@example.com"
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl text-[#17261E] focus:outline-none focus:border-[#2D7A47] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#14452F] mb-1.5"
                  >
                    Message or Crop Inquiry
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Tell us about your crop question, region, or feedback..."
                    required
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#DCD4C0] rounded-xl text-[#17261E] focus:outline-none focus:border-[#2D7A47] focus:bg-white resize-y"
                  />
                </div>

                {contactError && (
                  <p
                    role="alert"
                    className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-4 py-2.5"
                  >
                    {contactError}
                  </p>
                )}

                {contactSuccess && (
                  <p
                    role="status"
                    className="text-sm text-[#14452F] bg-[#E7F3EB] border border-[#BBDAC5] rounded-xl px-4 py-2.5"
                  >
                    {contactSuccess}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={contactSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#14452F] hover:bg-[#1C5A3E] disabled:opacity-60 rounded-xl transition-colors"
                >
                  <Send className="w-4 h-4" />
                  {contactSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
