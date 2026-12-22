"use client";

import { useCallback, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";

import { AccessibilityContext } from "./AccessibilityContext";

import {
  DEFAULT_ACCESSIBILITY_PREFERENCES,
  type AccessibilityPreferences,
} from "@/types/accessibility";

const STORAGE_KEY = "ecole10-accessibility-v1";

const DEFAULTS = DEFAULT_ACCESSIBILITY_PREFERENCES;

let preferences = DEFAULTS;
let initialized = false;

const listeners = new Set<() => void>();

function parsePreferences(raw: string | null): AccessibilityPreferences {
  if (!raw) return DEFAULTS;

  try {
    const data = JSON.parse(raw);

    if (!data || typeof data !== "object") {
      return DEFAULTS;
    }

    return {
      fontScale:
        data.fontScale === 1 ||
        data.fontScale === 1.25 ||
        data.fontScale === 1.5 ||
        data.fontScale === 2
          ? data.fontScale
          : DEFAULTS.fontScale,

      highContrast: data.highContrast === true,
      wideSpacing: data.wideSpacing === true,
      largeTargets: data.largeTargets === true,
      reducedMotion: data.reducedMotion === true,
    };
  } catch {
    return DEFAULTS;
  }
}

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function handleStorage(event: StorageEvent) {
  if (event.key === STORAGE_KEY || event.key === null) {
    preferences = parsePreferences(event.newValue);
    notifyListeners();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  if (listeners.size === 1) {
    window.addEventListener("storage", handleStorage);
  }

  if (!initialized) {
    initialized = true;

    try {
      preferences = parsePreferences(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      preferences = DEFAULTS;
    }
  }

  return () => {
    listeners.delete(listener);

    if (listeners.size === 0) {
      window.removeEventListener("storage", handleStorage);
      initialized = false;
    }
  };
}

function getSnapshot() {
  return preferences;
}

function getServerSnapshot() {
  return DEFAULTS;
}

function updatePreferences(next: AccessibilityPreferences) {
  preferences = next;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Preferences remain available in memory.
  }

  notifyListeners();
}

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const preferences = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setPreference = useCallback(
    <K extends keyof AccessibilityPreferences>(key: K, value: AccessibilityPreferences[K]) => {
      updatePreferences({
        ...getSnapshot(),
        [key]: value,
      });
    },
    [],
  );

  const resetPreferences = useCallback(() => {
    updatePreferences(DEFAULTS);
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    root.dataset.contrast = preferences.highContrast ? "high" : "normal";

    root.dataset.spacing = preferences.wideSpacing ? "wide" : "normal";

    root.dataset.targets = preferences.largeTargets ? "large" : "normal";

    root.dataset.motion = preferences.reducedMotion ? "reduced" : "system";

    root.style.setProperty("--font-scale", String(preferences.fontScale));
  }, [preferences]);

  const value = useMemo(
    () => ({
      preferences,
      setPreference,
      resetPreferences,
    }),
    [preferences, setPreference, resetPreferences],
  );

  return <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>;
}
