import content from '../../data/content.json';

const DELAY = 1500;

const simulateRequest = (data, shouldFail = false) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Network response was not ok'));
      } else {
        resolve(data);
      }
    }, DELAY);
  });
};

export const fetchHeroContent = (shouldFail = false) => {
  return simulateRequest({
    navigation: content.navigation,
    hero: content.hero
  }, shouldFail);
};

export const fetchFeaturesContent = (shouldFail = false) => {
  return simulateRequest({
    featuresSection: content.featuresSection,
    carousel: content.carousel
  }, shouldFail);
};
