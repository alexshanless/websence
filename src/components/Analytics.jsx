import { useEffect } from 'react';
import { analyticsConfig, startAnalytics } from '../lib/analytics';

const config = analyticsConfig({
  production: import.meta.env.PROD,
  deployContext: import.meta.env.BUILD_DEPLOY_CONTEXT,
  enabled: import.meta.env.VITE_ENABLE_ANALYTICS,
  measurementId: import.meta.env.VITE_GA4_MEASUREMENT_ID,
});

// Layout supplies no consent until an approved consent flow is implemented.
export default function Analytics({ consentGranted = false }) {
  useEffect(() => {
    startAnalytics(config, consentGranted);
  }, [consentGranted]);

  return null;
}
