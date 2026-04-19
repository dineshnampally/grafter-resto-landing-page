import { useState, useEffect, useCallback } from 'react';
import { fetchHeroContent, fetchFeaturesContent } from '../services/api';

export const useContent = () => {
  const [data, setData] = useState({ heroData: null, featuresData: null });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadContent = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [heroResponse, featuresResponse] = await Promise.all([
        fetchHeroContent(),
        fetchFeaturesContent()
      ]);
      
      setData({
        heroData: heroResponse,
        featuresData: featuresResponse
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load content. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  return { ...data, isLoading, error, retry: loadContent };
};
