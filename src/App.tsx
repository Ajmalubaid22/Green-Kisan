import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { DashboardLayout } from './layouts/DashboardLayout';
import { PublicLayout } from './layouts/PublicLayout';
import { AboutPage } from './pages/AboutPage';
import { CropManagementPage } from './pages/CropManagementPage';
import { DashboardPage } from './pages/DashboardPage';
import { FertilizerPage } from './pages/FertilizerPage';
import { HomePage } from './pages/HomePage';
import { OrganicFarmingPage } from './pages/OrganicFarmingPage';
import { PestManagementPage } from './pages/PestManagementPage';
import { PesticideSafetyPage } from './pages/PesticideSafetyPage';
import { PlantDoctorPage } from './pages/PlantDoctorPage';

function AppRouter() {
  const { currentPage } = useApp();

  if (currentPage === 'dashboard') {
    return (
      <DashboardLayout>
        <DashboardPage />
      </DashboardLayout>
    );
  }

  let content: React.ReactNode;
  switch (currentPage) {
    case 'about':
      content = <AboutPage />;
      break;
    case 'plant-doctor':
      content = <PlantDoctorPage />;
      break;
    case 'fertilizers':
      content = <FertilizerPage />;
      break;
    case 'crops':
      content = <CropManagementPage />;
      break;
    case 'pests':
      content = <PestManagementPage />;
      break;
    case 'organic':
      content = <OrganicFarmingPage />;
      break;
    case 'safety':
      content = <PesticideSafetyPage />;
      break;
    case 'home':
    default:
      content = <HomePage />;
      break;
  }

  return <PublicLayout>{content}</PublicLayout>;
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
