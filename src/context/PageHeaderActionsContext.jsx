import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const PageHeaderActionsContext = createContext({
  actions: null,
  setActions: () => {},
});

export function PageHeaderActionsProvider({ children }) {
  const [actions, setActionsState] = useState(null);

  const setActions = useCallback((next) => {
    setActionsState(next);
  }, []);

  const value = useMemo(() => ({ actions, setActions }), [actions, setActions]);

  return (
    <PageHeaderActionsContext.Provider value={value}>
      {children}
    </PageHeaderActionsContext.Provider>
  );
}

export function usePageHeaderActions() {
  return useContext(PageHeaderActionsContext);
}

/**
 * Sayfa mount olduğunda SimpleHeader sağ üst aksiyonunu kaydeder; unmount'ta temizler.
 */
export function useSetPageHeaderActions(actionsNode) {
  const { setActions } = usePageHeaderActions();

  useEffect(() => {
    setActions(actionsNode);
    return () => setActions(null);
  }, [setActions, actionsNode]);
}
