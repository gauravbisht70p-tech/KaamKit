import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

const MAX_RECENT = 8;

export function useToolPrefs() {
  const [favorites, setFavorites] = useLocalStorage('kaamkit_favorites', []);
  const [recentIds, setRecentIds] = useLocalStorage('kaamkit_recent', []);

  const toggleFavorite = useCallback(
    (toolId) => {
      setFavorites((prev) =>
        prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [toolId, ...prev]
      );
    },
    [setFavorites]
  );

  const isFavorite = useCallback((toolId) => favorites.includes(toolId), [favorites]);

  const recordRecent = useCallback(
    (toolId) => {
      setRecentIds((prev) => [toolId, ...prev.filter((id) => id !== toolId)].slice(0, MAX_RECENT));
    },
    [setRecentIds]
  );

  const clearRecent = useCallback(() => {
    setRecentIds([]);
  }, [setRecentIds]);

  return {
    favorites,
    recentIds,
    toggleFavorite,
    isFavorite,
    recordRecent,
    clearRecent,
  };
}
