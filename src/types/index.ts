export type PageId =
  | 'home'
  | 'about'
  | 'plant-doctor'
  | 'fertilizers'
  | 'crops'
  | 'pests'
  | 'organic'
  | 'safety'
  | 'dashboard';

export type DashboardTab =
  | 'overview'
  | 'plant-doctor'
  | 'fertilizers'
  | 'crops'
  | 'pests'
  | 'organic'
  | 'history'
  | 'saved-recommendations'
  | 'feedback';

export interface FertilizerActionItem {
  name: string;
  type: string;
  nutrientsSupplied: string;
  whyRecommended: string;
  howToUse: string;
}

export interface OrganicFertilizerItem {
  name: string;
  benefits: string;
  howToUse: string;
}

export interface CropAdvisoryResult {
  cropName: string;
  diseaseName: string;
  pestName: string;
  problemSummary: string;
  recommendedFertilizers: FertilizerActionItem[];
  howToUseSteps: string[];
  organicFertilizers: OrganicFertilizerItem[];
  pestAndDiseaseManagement: string[];
  preventiveMeasures: string[];
  safetyPrecautions: string[];
  soilTestingRequired: boolean;
  additionalNotes: string;
}

export interface AdvisoryResponse {
  success: boolean;
  id: string;
  analysisDate: string;
  data: CropAdvisoryResult;
  databaseStatus?: {
    connected: boolean;
    persisted: boolean;
    note: string;
  };
}

export interface SessionAnalysisRecord {
  id: string;
  cropName: string;
  diseaseName: string;
  pestName: string;
  growthStage: string;
  result: CropAdvisoryResult;
  analysisDate: string;
  persistedInDatabase: boolean;
}

export interface CropRecord {
  id: string;
  cropName: string;
  scientificName: string;
  season: string;
  category: string;
  soilRequirements: string;
  climateRequirements: string;
  waterRequirements: string;
  fertilizerInformation: string;
  commonDiseases: string[];
  commonPests: string[];
  cropMaintenance: string;
  harvestingInformation: string;
}

export interface FertilizerRecord {
  id: string;
  name: string;
  category: string;
  nutrientsSupplied: string;
  benefits: string[];
  generalUsageInstructions: string;
  organicAlternatives: string[];
  safetyPrecautions: string[];
  suitableStages: string[];
  targetProblems: string[];
}

export interface GeneratedRecommendation {
  id: string;
  cropName: string;
  growthStage: string;
  problem: string;
  soilInfo: string;
  recommendationSummary: string;
  recommendedFertilizers: FertilizerRecord[];
  organicPriorityNotes: string[];
  precautions: string[];
  soilTestingRecommended: boolean;
  date: string;
  persistedInDatabase: boolean;
}

export interface PestDiseaseGuide {
  id: string;
  name: string;
  type: 'Pest' | 'Disease';
  affectedCrops: string[];
  visibleSymptoms: string[];
  preventiveMeasures: string[];
  biologicalControl: string[];
  ipmSteps: string[];
  responsibleTreatmentGuidance: string;
}

export interface OrganicMethod {
  id: string;
  title: string;
  category: 'Soil Fertility' | 'Natural Pest Control' | 'Ecological Practice';
  description: string;
  preparation: string[];
  benefits: string[];
  usage: string;
  precautions: string[];
}

export interface SafetySection {
  id: string;
  title: string;
  summary: string;
  keyRules: string[];
}

export interface FertilizerPrefill {
  cropName: string;
  problem: string;
  sourceLabel?: string;
}
