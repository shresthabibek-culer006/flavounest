import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'savedRecipeIds';

export function useSavedRecipes() {
  const [savedIds, setSavedIds] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) setSavedIds(parsed);
    } catch {
      setSavedIds([]);
    }
  }, []);

  const persist = (nextIds) => {
    setSavedIds(nextIds);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextIds));
  };

  const toggleSaved = (recipeId) => {
    if (!recipeId) return;
    if (savedIds.includes(recipeId)) {
      persist(savedIds.filter((id) => id !== recipeId));
    } else {
      persist([...savedIds, recipeId]);
    }
  };

  const isSaved = (recipeId) => savedIds.includes(recipeId);

  return useMemo(
    () => ({ savedIds, isSaved, toggleSaved }),
    [savedIds]
  );
}

