import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Palette, paletteFor } from './palettes';
import { AppState, DEFAULT_STATE, loadState, saveState, ThemeName } from '../storage/store';
import { createT, isRTL, Locale, resolveLocale, T } from '../i18n';

type Ctx = {
  state: AppState;
  setState: (next: AppState) => Promise<void>;
  palette: Palette;
  setTheme: (name: ThemeName) => Promise<void>;
  setLocale: (locale: Locale | null) => Promise<void>;
  locale: Locale;
  rtl: boolean;
  t: T;
  ready: boolean;
};

const AppCtx = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setStateInternal] = useState<AppState>(DEFAULT_STATE);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const loaded = await loadState();
      setStateInternal(loaded);
      setReady(true);
    })();
  }, []);

  const setState = useCallback(async (next: AppState) => {
    setStateInternal(next);
    await saveState(next);
  }, []);

  const setTheme = useCallback(
    async (name: ThemeName) => {
      const next: AppState = { ...state, settings: { ...state.settings, theme: name } };
      await setState(next);
    },
    [state, setState],
  );

  const setLocale = useCallback(
    async (locale: Locale | null) => {
      const next: AppState = { ...state, settings: { ...state.settings, locale } };
      await setState(next);
    },
    [state, setState],
  );

  const palette = useMemo(() => paletteFor(state.settings.theme), [state.settings.theme]);
  const locale = useMemo(() => resolveLocale(state.settings.locale), [state.settings.locale]);
  const t = useMemo(() => createT(locale), [locale]);
  const rtl = isRTL(locale);

  const value: Ctx = { state, setState, palette, setTheme, setLocale, locale, rtl, t, ready };

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp(): Ctx {
  const v = useContext(AppCtx);
  if (!v) throw new Error('useApp must be used inside AppProvider');
  return v;
}
