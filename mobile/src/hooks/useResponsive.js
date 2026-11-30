
import { useWindowDimensions } from 'react-native';

export default function useResponsive() {
  const { width, height } = useWindowDimensions();

  return {
    width,
    height,
    isSmallMobile: width < 375,
    isMobile: width < 600,
    isTablet: width >= 600 && width < 1024,
    isDesktop: width >= 1024,
    isLargeDesktop: width >= 1440,
    isLargeScreen: width >= 1920,
  };
}
