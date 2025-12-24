import { useWindowDimensions } from 'react-native';

export function useResponsive() {
  const { width } = useWindowDimensions();
  
  return {
    isMobile: width < 768,
    isDesktop: width >= 1024,
    width
  };
}