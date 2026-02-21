import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

export interface AccessibilitySettings {
  fontSize: number; // 1 = 100%, 1.25, 1.5, 1.75, 2, 2.5, 3
  highContrast: boolean;
  darkMode: boolean;
  reducedMotion: boolean;
  screenReaderMode: boolean;
  captionsEnabled: boolean;
  voiceControl: boolean;
  language: string;
}

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  updateSetting: <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => void;
  resetSettings: () => void;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
}

const defaultSettings: AccessibilitySettings = {
  fontSize: 1,
  highContrast: false,
  darkMode: false,
  reducedMotion: false,
  screenReaderMode: false,
  captionsEnabled: true,
  voiceControl: false,
  language: 'English',
};

const AccessibilityContext = createContext<AccessibilityContextType | null>(null);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    try {
      const saved = localStorage.getItem('accessora-accessibility');
      return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  useEffect(() => {
    localStorage.setItem('accessora-accessibility', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = `${settings.fontSize * 100}%`;

    const body = document.body;
    body.classList.toggle('high-contrast', settings.highContrast);
    body.classList.toggle('dark-mode', settings.darkMode);
    body.classList.toggle('reduce-motion', settings.reducedMotion);

    if (settings.darkMode) {
      body.style.backgroundColor = '#0F172A';
      body.style.color = '#F1F5F9';
    } else {
      body.style.backgroundColor = '#FAFAFA';
      body.style.color = '#0F172A';
    }
  }, [settings]);

  const updateSetting = useCallback(<K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(defaultSettings);
  }, []);

  const fontSizes = [1, 1.25, 1.5, 1.75, 2, 2.5, 3];

  const increaseFontSize = useCallback(() => {
    setSettings(prev => {
      const currentIndex = fontSizes.indexOf(prev.fontSize);
      const nextIndex = Math.min(currentIndex + 1, fontSizes.length - 1);
      return { ...prev, fontSize: fontSizes[nextIndex] };
    });
  }, []);

  const decreaseFontSize = useCallback(() => {
    setSettings(prev => {
      const currentIndex = fontSizes.indexOf(prev.fontSize);
      const nextIndex = Math.max(currentIndex - 1, 0);
      return { ...prev, fontSize: fontSizes[nextIndex] };
    });
  }, []);

  return (
    <AccessibilityContext.Provider value={{ settings, updateSetting, resetSettings, increaseFontSize, decreaseFontSize }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error('useAccessibility must be used within AccessibilityProvider');
  return ctx;
}
