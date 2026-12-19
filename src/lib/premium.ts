/**
 * Premium feature guard.
 * Determines whether a feature is available based on user subscription status.
 * In a production app, this would check a backend API or Stripe receipt.
 */
export type PremiumFeature = 
  | "unlimited-saves" 
  | "offline-mode" 
  | "export-pdf" 
  | "export-docx" 
  | "progress-tracking"
  | "ad-free";

export const premiumFeatures: Record<PremiumFeature, boolean> = {
  // These are free for all users
  "unlimited-saves": true,
  "offline-mode": true, // PWA offline already works
  
  // These require premium subscription
  "export-pdf": false,
  "export-docx": false,
  "progress-tracking": false,
  "ad-free": false,
};

/** Check if a premium feature is available for the current user */
export function hasPremiumFeature(feature: PremiumFeature): boolean {
  return premiumFeatures[feature];
}

/** Upgrade to premium (placeholder - would integrate with Stripe/payment) */
export function upgradePremium(): Promise<{ success: boolean; redirectUrl: string }> {
  return Promise.resolve({
    success: false,
    redirectUrl: "/premium",
  });
}