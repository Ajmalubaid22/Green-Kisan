import type {
  AdvisoryResponse,
  CropRecord,
  FertilizerRecord,
  GeneratedRecommendation,
  OrganicMethod,
  PestDiseaseGuide,
  SafetySection,
  SessionAnalysisRecord,
} from '../types';

const API_BASE = ((import.meta.env.VITE_API_BASE_URL as string | undefined) || '').replace(/\/$/, '');

export class ApiError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

async function requestJson<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers || {});
  if (!(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  let payload: Record<string, unknown> = {};
  let parsedJson = false;
  try {
    payload = (await response.json()) as Record<string, unknown>;
    parsedJson = true;
  } catch {
    payload = {};
  }

  if (!response.ok) {
    const errorMsg =
      typeof payload.error === 'string'
        ? payload.error
        : `Request failed with status ${response.status}`;
    const code = typeof payload.code === 'string' ? payload.code : undefined;
    throw new ApiError(errorMsg, response.status, code);
  }

  if (!parsedJson || typeof payload !== 'object' || payload === null) {
    throw new ApiError(
      'Received an unexpected response from the server. Please refresh and try again.',
      502
    );
  }

  return payload as T;
}

export const api = {
  getHealth: () =>
    requestJson<{
      status: string;
      geminiConfigured: boolean;
      database: { connected: boolean; mode: string; message: string };
    }>('/api/health'),

  diagnoseDiseasePest: (body: {
    cropName?: string;
    diseaseName?: string;
    pestName?: string;
    growthStage?: string;
    notes?: string;
  }) =>
    requestJson<AdvisoryResponse>('/api/advisory/diagnose', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  getAnalysisHistory: () =>
    requestJson<{
      success: boolean;
      databaseConnected: boolean;
      persistenceStatus: string;
      message: string;
      data: SessionAnalysisRecord[];
    }>('/api/analysis/history', { method: 'GET' }),

  deleteAnalysis: (id: string) =>
    requestJson<{ success: boolean; message: string }>(
      `/api/analysis/${encodeURIComponent(id)}`,
      { method: 'DELETE' }
    ),

  getCrops: (params?: { search?: string; season?: string; category?: string }) => {
    const query = new URLSearchParams();
    if (params?.search) query.set('search', params.search);
    if (params?.season && params.season !== 'all') query.set('season', params.season);
    if (params?.category && params.category !== 'all') query.set('category', params.category);
    const suffix = query.toString() ? `?${query.toString()}` : '';
    return requestJson<{ success: boolean; count: number; data: CropRecord[] }>(
      `/api/crops${suffix}`
    );
  },

  getFertilizers: (params?: { category?: string; search?: string }) => {
    const query = new URLSearchParams();
    if (params?.category && params.category !== 'all') query.set('category', params.category);
    if (params?.search) query.set('search', params.search);
    const suffix = query.toString() ? `?${query.toString()}` : '';
    return requestJson<{ success: boolean; count: number; data: FertilizerRecord[] }>(
      `/api/fertilizers${suffix}`
    );
  },

  createRecommendation: (body: {
    cropName: string;
    growthStage: string;
    problem: string;
    soilInfo?: string;
  }) =>
    requestJson<{
      success: boolean;
      databaseConnected: boolean;
      message: string;
      data: GeneratedRecommendation;
    }>('/api/recommendations', { method: 'POST', body: JSON.stringify(body) }),

  getRecommendations: () =>
    requestJson<{
      success: boolean;
      databaseConnected: boolean;
      message: string;
      data: GeneratedRecommendation[];
    }>('/api/recommendations', { method: 'GET' }),

  getPests: (params?: { crop?: string; symptom?: string; type?: string }) => {
    const query = new URLSearchParams();
    if (params?.crop && params.crop !== 'all') query.set('crop', params.crop);
    if (params?.symptom) query.set('symptom', params.symptom);
    if (params?.type && params.type !== 'all') query.set('type', params.type);
    const suffix = query.toString() ? `?${query.toString()}` : '';
    return requestJson<{ success: boolean; count: number; data: PestDiseaseGuide[] }>(
      `/api/pests${suffix}`
    );
  },

  getOrganicMethods: () =>
    requestJson<{ success: boolean; count: number; data: OrganicMethod[] }>(
      '/api/organic-methods'
    ),

  getPesticideSafety: () =>
    requestJson<{ success: boolean; count: number; data: SafetySection[] }>(
      '/api/pesticide-safety'
    ),

  submitFeedback: (body: { rating: number; comments: string; farmerName?: string }) =>
    requestJson<{ success: boolean; message: string }>('/api/feedback', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  submitContact: (body: { name: string; email: string; message: string }) =>
    requestJson<{ success: boolean; message: string; referenceId: string }>('/api/contact', {
      method: 'POST',
      body: JSON.stringify(body),
    }),
};
