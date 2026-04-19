import React from 'react';
import { useContent } from './hooks/useContent';
import HeroSection from './sections/HeroSection';
import FeaturesSection from './sections/FeaturesSection';
import ErrorState from './components/ui/ErrorState';
import './styles/global.css'; 

function App() {
  const { heroData, featuresData, isLoading, error, retry } = useContent();

  if (error) {
    return <ErrorState message={error} onRetry={retry} />;
  }

  return (
    <main>
      <HeroSection 
        content={heroData?.hero} 
        isLoading={isLoading} 
      />
      <FeaturesSection 
        content={featuresData?.featuresSection} 
        isLoading={isLoading} 
      />
    </main>
  );
}

export default App;
