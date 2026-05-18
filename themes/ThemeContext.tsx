import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Palette, paletteFor } from './palettes';
import { AppState, DEFAULT_STATE, loadState, saveState, ThemeName } from '../storage/store';

type Ctx = {
  state: AppState;
  setState: (next: AppState) => Promise<void>;
  palette: Palette;
  setTheme: (name: ThemeName) => Promise<void>;
  ready: boolean;
};

const ThemeCtx = createContext<Ctx | null>(null);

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

  const palette = useMemo(() => paletteFor(state.settings.theme), [state.settings.theme]);

  const value: Ctx = { state, setState, palette, setTheme, ready };

  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

export function useApp(): Ctx {
  const v = useContext(ThemeCtx);
  if (!v) throw new Error('useApp must be used inside AppProvider');
  return v;
}
