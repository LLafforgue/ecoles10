"use client";

import { useAccessibility } from "@/hooks/useAccessibility";
import { Button } from "@/components/ui/Button/Button";
import type { FontScale } from "@/types/accessibility";

export function AccessibilityPanel() {
  const { preferences, setPreference, resetPreferences } = useAccessibility();

  return (
    <fieldset>
      <legend>Préférences d’accessibilité</legend>

      <p>
        <label>
          Taille du texte :{" "}
          <select
            value={preferences.fontScale}
            onChange={(event) =>
              setPreference("fontScale", Number(event.target.value) as FontScale)
            }
          >
            <option value={1}>100 %</option>
            <option value={1.25}>125 %</option>
            <option value={1.5}>150 %</option>
            <option value={2}>200 %</option>
          </select>
        </label>
      </p>

      <p>
        <label>
          <input
            type="checkbox"
            checked={preferences.highContrast}
            onChange={(event) => setPreference("highContrast", event.target.checked)}
          />
          Contraste renforcé
        </label>
      </p>

      <p>
        <label>
          <input
            type="checkbox"
            checked={preferences.wideSpacing}
            onChange={(event) => setPreference("wideSpacing", event.target.checked)}
          />
          Espacement du texte renforcé
        </label>
      </p>

      <p>
        <label>
          <input
            type="checkbox"
            checked={preferences.largeTargets}
            onChange={(event) => setPreference("largeTargets", event.target.checked)}
          />
          Grandes zones interactives
        </label>
      </p>

      <p>
        <label>
          <input
            type="checkbox"
            checked={preferences.reducedMotion}
            onChange={(event) => setPreference("reducedMotion", event.target.checked)}
          />
          Réduire les animations
        </label>
      </p>

      <Button variant="secondary" onClick={resetPreferences}>
        Réinitialiser
      </Button>
    </fieldset>
  );
}
