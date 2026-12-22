export type FontScale = 1 | 1.25 | 1.5 | 2;

export type AccessibilityPreferences = {
  fontScale: FontScale;
  highContrast: boolean;
  wideSpacing: boolean;
  largeTargets: boolean;
  reducedMotion: boolean;
};

export type AccessibilityContextValue = {
  preferences: AccessibilityPreferences;
  setPreference: <K extends keyof AccessibilityPreferences>(
    key: K,
    value: AccessibilityPreferences[K],
  ) => void;
  resetPreferences: () => void;
};

export const DEFAULT_ACCESSIBILITY_PREFERENCES: AccessibilityPreferences = {
  fontScale: 1,
  highContrast: false,
  wideSpacing: false,
  largeTargets: false,
  reducedMotion: false,
};
