import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.abdullahalhadi.nooracademy',
  appName: 'Noor Academy',
  webDir: 'dist',
  backgroundColor: '#0B1F3A',
  android: {
    backgroundColor: '#0B1F3A',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#0B1F3A',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    },
  },
};

export default config;
